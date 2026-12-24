import {
  BoxGeometry, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, DirectionalLight, DoubleSide, ExtrudeGeometry, Group,
  HemisphereLight, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, OrthographicCamera, Path, Scene, Shape, SphereGeometry, Vector3,
  type BufferGeometry, type Material,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { shieldShape } from './shield-shape';
import type { SceneBuilder } from './types';

/** One small world for the three businesses: a warehouse, a protected server room and a studio, joined by the delivery road. */

const W = 21;
const D = 11;

function roundedRect<T extends Path>(target: T, width: number, depth: number, radius: number): T {
  const x = width / 2;
  const y = depth / 2;
  target.moveTo(-x + radius, -y);
  target.lineTo(x - radius, -y); target.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0, false);
  target.lineTo(x, y - radius); target.absarc(x - radius, y - radius, radius, 0, Math.PI / 2, false);
  target.lineTo(-x + radius, y); target.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI, false);
  target.lineTo(-x, -y + radius); target.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5, false);
  return target;
}

function slab(shape: Shape, height: number) {
  const geometry = new ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 20 });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export const build: SceneBuilder = () => {
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 120);
  const mat = (color: string, extra = {}) => new MeshStandardMaterial({ color, roughness: .82, ...extra });
  const m = {
    ground: mat('#c3d1b3'), road: mat('#0c5040'), dash: mat('#c5eb62'), white: mat('#ffffff'), cream: mat('#eef0e4'), green: mat('#0c5040'),
    leaf: mat('#2f7d5b'), lime: mat('#c5eb62'), maize: mat('#e8b84a'), wood: mat('#b98a4e'), navy: mat('#0b2a4d'), blue: mat('#0a7bff'), ink: mat('#192820'),
    peach: mat('#ffba98'), lilac: mat('#cdb9f2'), tyre: mat('#1b211f'), glass: mat('#bfe0ff', { roughness: .3 }),
  };
  const led = new MeshBasicMaterial({ color: '#5fd0ff' });
  const dome = new MeshStandardMaterial({ color: '#4aa3ff', transparent: true, opacity: .16, roughness: .2, side: DoubleSide, depthWrite: false });

  const add = (parent: Group, geometry: BufferGeometry, material: Material, x: number, y: number, z: number, shadow = true) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, r = .06) => new RoundedBoxGeometry(w, h, d, 3, r);

  // Ground and the loop road.
  const base = new Group();
  add(base, slab(roundedRect(new Shape(), W, D, 2.2), .5), m.ground, 0, -.5, 0);
  const ring = roundedRect(new Shape(), W - 1.2, D - 1.2, 1.9);
  ring.holes.push(roundedRect(new Path(), W - 3.8, D - 3.8, .8));
  add(base, slab(ring, .05), m.road, 0, 0, 0, false);
  scene.add(base);

  // The truck follows the middle of the road.
  const middle = roundedRect(new Path(), W - 2.5, D - 2.5, 1.35).getSpacedPoints(120).slice(0, -1);
  const route = new CatmullRomCurve3(middle.map(point => new Vector3(point.x, .05, -point.y)), true);
  for (let i = 0; i < 44; i++) {
    const dash = add(base, new BoxGeometry(.5, .012, .07), m.dash, 0, 0, 0, false);
    dash.position.copy(route.getPointAt(i / 44)).setY(.06);
    const way = route.getTangentAt(i / 44);
    dash.rotation.y = Math.atan2(-way.z, way.x);
  }

  // 1. Logistics: warehouse, silos and stacked produce.
  const supply = new Group();
  supply.position.set(-5.7, 0, -.1);
  add(supply, box(3.5, 1.7, 2.7), m.white, -.2, .85, -.5);
  const gable = new Shape();
  gable.moveTo(-1.55, 0); gable.lineTo(1.55, 0); gable.lineTo(0, 1.05); gable.closePath();
  const roof = new ExtrudeGeometry(gable, { depth: 3.8, bevelEnabled: false });
  roof.translate(0, 0, -1.9); roof.rotateY(Math.PI / 2);
  add(supply, roof, m.green, -.2, 1.7, -.5);
  add(supply, box(1.15, 1.15, .1, .03), m.lime, -.75, .58, .87);
  add(supply, box(.8, 1.15, .1, .03), m.cream, .75, .58, .87);
  for (const [x, z] of [[2.25, -1.35], [2.25, -.05]]) {
    add(supply, new CylinderGeometry(.55, .55, 2.1, 28), m.cream, x, 1.05, z);
    add(supply, new ConeGeometry(.62, .5, 28), m.green, x, 2.35, z);
  }
  for (const [x, y, z] of [[-1.7, .22, 1.75], [-1.2, .22, 1.75], [-1.45, .62, 1.75], [.7, .22, 1.8], [1.2, .22, 1.8]]) add(supply, box(.46, .4, .46, .05), y > .5 ? m.maize : m.wood, x, y, z);

  // 2. ZeenTheCyber: servers under a protective dome with a shield above.
  const cyber = new Group();
  cyber.position.set(.35, 0, 0);
  add(cyber, new CylinderGeometry(2.35, 2.35, .16, 56), m.navy, 0, .08, 0);
  const lights: Mesh[] = [];
  for (const [x, h, z] of [[-1, 1.45, -.2], [0, 1.85, -.4], [1, 1.45, -.2]]) {
    add(cyber, box(.8, h, .85), m.navy, x, h / 2 + .16, z);
    for (let y = .45; y < h; y += .3) lights.push(add(cyber, new BoxGeometry(.5, .07, .03), led.clone(), x, y + .1, z + .44, false));
  }
  const cover = add(cyber, new SphereGeometry(2.25, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), dome, 0, .16, 0, false);
  cover.receiveShadow = false;
  const shield = new Group();
  const plate = new ExtrudeGeometry(shieldShape(.72), { depth: .2, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 4, curveSegments: 20 });
  add(shield, plate, m.blue, 0, 0, -.1);
  // A tick, drawn as two bars.
  const tick = new Group();
  add(tick, box(.13, .36, .08, .03), m.white, -.19, -.1, 0, false).rotation.z = Math.PI / 4;
  add(tick, box(.13, .66, .08, .03), m.white, .1, .02, 0, false).rotation.z = -Math.PI / 4;
  tick.position.z = .18;
  shield.add(tick);
  shield.position.set(0, 3.35, 0);
  cyber.add(shield);

  // 3. SuleZeen Academy: a screen with a play button, a desk and course books.
  const studio = new Group();
  studio.position.set(6, 0, -.1);
  add(studio, box(3.3, 2.05, .2, .1), m.ink, 0, 1.75, -1);
  add(studio, box(3, 1.76, .06, .04), m.lilac, 0, 1.75, -.88);
  add(studio, box(.3, .8, .2), m.ink, 0, .4, -1);
  add(studio, box(1.5, .1, .8), m.ink, 0, .05, -1);
  const play = new Shape();
  play.moveTo(-.26, -.36); play.lineTo(.4, 0); play.lineTo(-.26, .36); play.closePath();
  const playButton = new Group();
  add(playButton, new CylinderGeometry(.62, .62, .12, 40), m.ink, 0, 0, 0).rotation.x = Math.PI / 2;
  add(playButton, new ExtrudeGeometry(play, { depth: .07, bevelEnabled: false }), m.lime, 0, 0, .06, false);
  playButton.position.set(0, 1.78, -.72);
  studio.add(playButton);
  add(studio, box(2.5, .1, .95), m.white, -.1, .72, .85);
  for (const x of [-1.2, 1]) add(studio, box(.1, .68, .8, .02), m.ink, x, .34, .85);
  add(studio, box(.85, .05, .55, .02), m.ink, -.5, .8, .9);
  const lid = add(studio, box(.85, .55, .04, .02), m.ink, -.5, 1.07, .6);
  lid.rotation.x = -.2;
  add(studio, box(.62, .13, .46, .02), m.peach, .65, .84, .85);
  add(studio, box(.58, .13, .44, .02), m.lime, .68, .97, .84).rotation.y = .2;
  add(studio, box(.6, .13, .44, .02), m.blue, .64, 1.1, .86).rotation.y = -.12;

  // Trees fill the gaps between the three.
  const trees = new Group();
  for (const [x, z, s] of [[-8.1, -2.4, .9], [-8.3, 1.9, .75], [-2.6, -2.7, 1], [-2.7, 2.2, .7], [3.3, -2.7, .95], [3.4, 2.2, .75], [8.3, -2.5, .85], [8.3, 2, .8]]) {
    const tree = new Group();
    add(tree, new CylinderGeometry(.08, .1, .5, 10), m.wood, 0, .25, 0);
    add(tree, new SphereGeometry(.5, 20, 14), m.leaf, 0, .95, 0).scale.y = 1.2;
    tree.position.set(x, 0, z);
    tree.scale.setScalar(s);
    trees.add(tree);
  }

  // Delivery truck, facing +x.
  const truck = new Group();
  add(truck, box(1.55, .95, .85), m.white, -.35, .78, 0);
  add(truck, box(1.56, .16, .87, .02), m.lime, -.35, .62, 0, false);
  add(truck, box(.62, .72, .8, .1), m.lime, .8, .62, 0);
  add(truck, box(.06, .3, .64, .02), m.glass, 1.1, .76, 0, false);
  add(truck, box(2.3, .12, .7, .03), m.tyre, 0, .25, 0);
  const wheels: Mesh[] = [];
  for (const x of [-.75, -.2, .78]) for (const z of [-.38, .38]) {
    const wheel = new CylinderGeometry(.2, .2, .14, 18);
    wheel.rotateX(Math.PI / 2);
    wheels.push(add(truck, wheel, m.tyre, x, .2, z));
  }
  scene.add(supply, cyber, studio, trees, truck);

  const sky = new HemisphereLight('#ffffff', '#b9c7ad', 1.7);
  const sun = new DirectionalLight('#fffaf0', 2.2);
  sun.position.set(-7, 14, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 10, bottom: -10, near: 1, far: 40 });
  sun.shadow.radius = 3;
  sun.shadow.normalBias = .03;
  scene.add(sky, sun);

  const rise = (group: Group, time: number, delay: number) => {
    const t = MathUtils.clamp((time - delay) / .8, 0, 1);
    const eased = 1 - (1 - t) ** 3;
    group.scale.set(eased || .001, eased || .001, eased || .001);
  };

  const focus = new Vector3(0, .9, 0);
  const corners = [-1, 1].flatMap(x => [-1, 1].flatMap(z => [new Vector3(x * W / 2, -.5, z * D / 2), new Vector3(x * 6, x === 0 ? 0 : 3.4, z * 1)]));
  corners.push(new Vector3(.35, 5.2, 0));
  let turn = 0;
  let tilt = 0;
  let facing = .5;
  let poked = -10;
  const aim = () => {
    const azimuth = facing + turn;
    const height = .56 + tilt;
    camera.position.set(Math.sin(azimuth) * Math.cos(height), Math.sin(height), Math.cos(azimuth) * Math.cos(height)).multiplyScalar(40).add(focus);
    camera.lookAt(focus);
    camera.updateMatrixWorld();
  };

  const world = {
    scene, camera, stillAt: 9,
    anchors: [new Vector3(-5.9, 3.5, -.5), new Vector3(.35, 4.6, 0), new Vector3(6, 3.3, -1)],
    update(time: number, delta: number, pointer: { x: number; y: number }) {
      rise(supply, time, .1); rise(cyber, time, .3); rise(studio, time, .5); rise(trees, time, .7); rise(truck, time, .9);
      const at = (time / 34 + .02) % 1;
      truck.position.copy(route.getPointAt(at));
      const way = route.getTangentAt(at);
      truck.rotation.y = Math.atan2(-way.z, way.x);
      // A tap makes the truck hop and the shield spin.
      const hop = MathUtils.clamp((time - poked) / .6, 0, 1);
      truck.position.y += Math.sin(hop * Math.PI) * .9;
      wheels.forEach(wheel => { wheel.rotation.z = -time * 8; });
      shield.position.y = 3.35 + Math.sin(time * 1.1) * .08;
      shield.rotation.y = .35 + Math.sin(time * .5) * .4 + MathUtils.clamp((time - poked) / 1.2, 0, 1) * Math.PI * 2;
      playButton.scale.setScalar(1 + Math.max(0, Math.sin(time * 1.6)) * .06);
      lights.forEach((light, index) => { (light.material as MeshBasicMaterial).color.setStyle(Math.sin(time * 1.3 + index * 1.7) > -.35 ? '#5fd0ff' : '#1d4f86'); });
      const ease = 1 - Math.exp(-delta * 4);
      turn += (pointer.x * .14 - turn) * ease;
      tilt += (-pointer.y * .05 - tilt) * ease;
      aim();
    },
    resize(width: number, height: number) {
      // A narrow screen looks along the road, so the world fills a taller box.
      facing = width < 640 ? .95 : .5;
      turn = 0; tilt = 0;
      aim();
      const seen = corners.map(corner => corner.clone().applyMatrix4(camera.matrixWorldInverse));
      const xs = seen.map(point => point.x);
      const ys = seen.map(point => point.y);
      const midX = (Math.max(...xs) + Math.min(...xs)) / 2;
      const midY = (Math.max(...ys) + Math.min(...ys)) / 2;
      const halfW = (Math.max(...xs) - Math.min(...xs)) / 2 * 1.05;
      const halfH = (Math.max(...ys) - Math.min(...ys)) / 2 * 1.05;
      const aspect = width / height;
      const h = Math.max(halfH, halfW / aspect);
      Object.assign(camera, { left: midX - h * aspect, right: midX + h * aspect, top: midY + h, bottom: midY - h });
      camera.updateProjectionMatrix();
    },
    setTheme(dark: boolean) {
      m.ground.color = new Color(dark ? '#1b4a3b' : '#c3d1b3');
      m.road.color = new Color(dark ? '#0a2a21' : '#0c5040');
      m.white.color = new Color(dark ? '#e6ece4' : '#ffffff');
      sky.intensity = dark ? 1.25 : 1.7;
      sun.intensity = dark ? 2.1 : 2.2;
    },
    poke(time: number) { poked = time; },
  };
  return world;
};
