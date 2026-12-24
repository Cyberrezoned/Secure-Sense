import {
  CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, MathUtils, Mesh, MeshPhysicalMaterial, MeshStandardMaterial,
  PerspectiveCamera, Scene, TorusGeometry, Vector3, type BufferGeometry, type Material,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { shieldShape } from './shield-shape';
import type { SceneBuilder } from './types';

/** Layers of defence: three shield plates in front of a padlock, opening and closing slowly. */
export const build: SceneBuilder = () => {
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, .1, 60);
  const root = new Group();
  scene.add(root);
  const add = (parent: Group, geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  const plate = (size: number, depth: number) => {
    const geometry = new ExtrudeGeometry(shieldShape(size), { depth, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 5, curveSegments: 32 });
    geometry.translate(0, 0, -depth / 2);
    return geometry;
  };
  const back = add(root, plate(1.75, .16), new MeshStandardMaterial({ color: '#0b4fa8', roughness: .45, metalness: .25 }));
  const middle = add(root, plate(1.42, .12), new MeshPhysicalMaterial({ color: '#0a84ff', roughness: .25, metalness: .1, clearcoat: .6 }));
  const front = add(root, plate(1.08, .1), new MeshPhysicalMaterial({ color: '#7cc0ff', roughness: .15, clearcoat: 1, transparent: true, opacity: .82 }));

  const lock = new Group();
  const white = new MeshStandardMaterial({ color: '#ffffff', roughness: .4 });
  const navy = new MeshStandardMaterial({ color: '#07233f', roughness: .5 });
  add(lock, new RoundedBoxGeometry(.86, .68, .24, 5, .09), white, 0, -.2, 0);
  add(lock, new TorusGeometry(.26, .065, 18, 40, Math.PI), white, 0, .18, 0);
  for (const x of [-.26, .26]) add(lock, new CylinderGeometry(.065, .065, .12, 18), white, x, .14, 0);
  const hole = new CylinderGeometry(.085, .085, .03, 24);
  hole.rotateX(Math.PI / 2);
  add(lock, hole, navy, 0, -.13, .13);
  add(lock, new RoundedBoxGeometry(.07, .2, .03, 2, .01), navy, 0, -.26, .13);
  root.add(lock);

  scene.add(new HemisphereLight('#e6f3ff', '#0a2c52', 2.2));
  const key = new DirectionalLight('#ffffff', 3.2);
  key.position.set(-3, 4, 6);
  const rim = new DirectionalLight('#49a6ff', 3);
  rim.position.set(5, 1, -3);
  scene.add(key, rim);

  let turn = 0;
  let tilt = 0;
  let poked = -10;
  return {
    scene, camera, anchors: [] as Vector3[], stillAt: 4.7,
    update(time, delta, pointer) {
      const arrive = 1 - (1 - MathUtils.clamp(time / 1.1, 0, 1)) ** 3;
      root.scale.setScalar(.7 + arrive * .3);
      // The plates part and close once every nine seconds or so.
      const gap = .3 + (1 - Math.cos(time * .7)) / 2 * .34;
      back.position.z = -gap;
      middle.position.z = 0;
      front.position.z = gap;
      lock.position.z = gap * 2;
      const ease = 1 - Math.exp(-delta * 4);
      turn += (pointer.x * .3 - turn) * ease;
      tilt += (pointer.y * .16 - tilt) * ease;
      // A tap spins the shield once, with a little overshoot.
      const spin = MathUtils.clamp((time - poked) / 1.1, 0, 1);
      const whirl = spin <= 0 || spin >= 1 ? 0 : (1 + 2.70158 * (spin - 1) ** 3 + 1.70158 * (spin - 1) ** 2) * Math.PI * 2;
      root.rotation.set(.08 + tilt, -.62 + Math.sin(time * .35) * .16 + turn + whirl, 0);
      root.position.y = Math.sin(time * .9) * .05;
    },
    resize(width, height) {
      camera.aspect = width / height;
      // Keep the whole shield in frame whichever way the box is shaped.
      camera.position.set(0, 0, 8.2 * Math.max(1, 1 / camera.aspect));
      camera.updateProjectionMatrix();
    },
    setTheme() { /* The hero is navy in both themes. */ },
    poke(time) { poked = time; },
  };
};
