import {
  BoxGeometry, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, MathUtils, Mesh, MeshStandardMaterial,
  OrthographicCamera, Path, Scene, Shape, Vector3, type BufferGeometry, type Material, type Object3D,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/** Shared pieces for the small toy-like scenes: one camera style, one light rig and a few playful easings. */

export function roundedRect<T extends Path>(target: T, width: number, depth: number, radius: number): T {
  const x = width / 2;
  const y = depth / 2;
  target.moveTo(-x + radius, -y);
  target.lineTo(x - radius, -y); target.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0, false);
  target.lineTo(x, y - radius); target.absarc(x - radius, y - radius, radius, 0, Math.PI / 2, false);
  target.lineTo(-x + radius, y); target.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI, false);
  target.lineTo(-x, -y + radius); target.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5, false);
  return target;
}

/** A flat shape lifted into a slab whose top sits at y = height. */
export function slab(shape: Shape, height: number) {
  const geometry = new ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 20 });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export const clamp01 = (value: number) => MathUtils.clamp(value, 0, 1);
/** Overshoots a little before settling, for a bouncy arrival. */
export const backOut = (t: number) => { const c = 1.70158; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** A jiggle that fades out over about a second after `since` reaches zero. */
export const wobble = (since: number) => (since < 0 || since > 1.4 ? 0 : Math.sin(since * 17) * Math.exp(-since * 4));
/** Arrival scale: 0 before `delay`, then a springy grow to 1. */
export const popIn = (time: number, delay: number, length = .7) => {
  const t = clamp01((time - delay) / length);
  return t <= 0 ? .001 : Math.max(.001, backOut(t));
};
/** Squash and stretch around a base scale of 1, keeping the volume about the same. */
export const squash = (item: Object3D, amount: number) => { item.scale.set(1 - amount * .5, 1 + amount, 1 - amount * .5); };

export function hslFromTriplet(triplet: string) {
  const parts = triplet.trim().split(/\s+/);
  return parts.length === 3 ? `hsl(${parts.join(', ')})` : undefined;
}

type View = { focus: Vector3; azimuth: number; height: number; corners: Vector3[]; narrowAzimuth?: number };

export function createKit(view: View, reach = 11) {
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 140);
  const mat = (color: string, extra = {}) => new MeshStandardMaterial({ color, roughness: .82, ...extra });
  const add = (parent: Object3D, geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0, shadow = true) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, r = .06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, Math.min(w, h, d) / 2 - .001));

  const sky = new HemisphereLight('#ffffff', '#b9c7ad', 1.7);
  const sun = new DirectionalLight('#fffaf0', 2.2);
  sun.position.set(-7, 14, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 44 });
  sun.shadow.radius = 3;
  sun.shadow.normalBias = .03;
  scene.add(sky, sun);

  let azimuth = view.azimuth;
  let turn = 0;
  let tilt = 0;
  const aim = () => {
    const a = azimuth + turn;
    const h = view.height + tilt;
    camera.position.set(Math.sin(a) * Math.cos(h), Math.sin(h), Math.cos(a) * Math.cos(h)).multiplyScalar(44).add(view.focus);
    camera.lookAt(view.focus);
    camera.updateMatrixWorld();
  };
  /** Frames every corner, whatever the shape of the box. */
  const fit = (width: number, height: number) => {
    azimuth = width < 640 && view.narrowAzimuth !== undefined ? view.narrowAzimuth : view.azimuth;
    turn = 0; tilt = 0;
    aim();
    const seen = view.corners.map(corner => corner.clone().applyMatrix4(camera.matrixWorldInverse));
    const xs = seen.map(point => point.x);
    const ys = seen.map(point => point.y);
    const midX = (Math.max(...xs) + Math.min(...xs)) / 2;
    const midY = (Math.max(...ys) + Math.min(...ys)) / 2;
    const halfW = (Math.max(...xs) - Math.min(...xs)) / 2 * 1.06;
    const halfH = (Math.max(...ys) - Math.min(...ys)) / 2 * 1.06;
    const aspect = width / height;
    const h = Math.max(halfH, halfW / aspect);
    Object.assign(camera, { left: midX - h * aspect, right: midX + h * aspect, top: midY + h, bottom: midY - h });
    camera.updateProjectionMatrix();
  };
  /** Eases the camera toward the mouse, so the model leans a little as it moves. */
  const follow = (pointer: { x: number; y: number }, delta: number) => {
    const ease = 1 - Math.exp(-delta * 4);
    turn += (pointer.x * .16 - turn) * ease;
    tilt += (-pointer.y * .06 - tilt) * ease;
    aim();
  };

  return { scene, camera, mat, add, box, sky, sun, fit, follow };
}

export type Kit = ReturnType<typeof createKit>;

/** The delivery truck used across the site, facing +x. Its open bed is `bed`, at y = .62. */
export function makeTruck(kit: Kit, colors: { body: Material; trim: Material; cab: Material; tyre: Material; glass: Material }) {
  const { add, box } = kit;
  const truck = new Group();
  const body = new Group();
  truck.add(body);
  const bed = new Group();
  add(body, box(1.55, .12, .85, .03), colors.body, -.35, .56, 0);
  for (const z of [-.39, .39]) add(body, box(1.55, .36, .07, .03), colors.body, -.35, .74, z);
  add(body, box(.07, .36, .85, .03), colors.body, -1.1, .74, 0);
  add(body, box(1.56, .1, .87, .02), colors.trim, -.35, .5, 0, false);
  add(body, box(.62, .72, .8, .1), colors.cab, .8, .62, 0);
  add(body, box(.06, .3, .64, .02), colors.glass, 1.1, .76, 0, false);
  add(body, box(2.3, .12, .7, .03), colors.tyre, 0, .25, 0);
  bed.position.set(-.35, .62, 0);
  body.add(bed);
  const wheels: Mesh[] = [];
  for (const x of [-.75, -.2, .78]) for (const z of [-.38, .38]) {
    const wheel = new CylinderGeometry(.2, .2, .14, 18);
    wheel.rotateX(Math.PI / 2);
    wheels.push(add(truck, wheel, colors.tyre, x, .2, z));
  }
  return { truck, body, bed, wheels };
}

/** A round badge with a tick, facing +z. */
export function makeTick(kit: Kit, disc: Material, mark: Material, radius = .55) {
  const { add, box } = kit;
  const badge = new Group();
  const face = new CylinderGeometry(radius, radius, .16, 36);
  face.rotateX(Math.PI / 2);
  add(badge, face, disc);
  const s = radius / .55;
  add(badge, box(.12 * s, .3 * s, .08, .03), mark, -.15 * s, -.07 * s, .1, false).rotation.z = Math.PI / 4;
  add(badge, box(.12 * s, .56 * s, .08, .03), mark, .09 * s, .04 * s, .1, false).rotation.z = -Math.PI / 4;
  return badge;
}

/** A thin flat strip, used for road markings and screen lines. */
export const strip = (w: number, d: number) => new BoxGeometry(w, .012, d);
