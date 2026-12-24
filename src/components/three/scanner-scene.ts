import { Color, CylinderGeometry, Group, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { clamp01, createKit, makeTick, popIn, wobble } from './kit';
import type { SceneBuilder } from './types';

/** ZeenTheCyber: bugs crawl over the servers until the magnifier finds them and they become ticks. */

const LOOP = 9;
const SPOTS = [[-1.55, 1.5], [0, 2.3], [1.55, 1.1], [-1.55, .65], [1.55, 2.05]];

export const build: SceneBuilder = () => {
  const kit = createKit({
    focus: new Vector3(0, 1.6, 0), azimuth: .38, height: .3,
    corners: [-1, 1].flatMap(x => [-1, 1].flatMap(z => [new Vector3(x * 3.6, -.4, z * 2.4), new Vector3(x * 3.4, 4.4, z * .6)])),
  }, 7);
  const { scene, mat, add, box } = kit;
  const m = { base: mat('#12365c'), rim: mat('#0a7bff'), rack: mat('#0b2a4d'), face: mat('#163f6b'), bug: mat('#ff5a4e'), leg: mat('#2a1a1a'),
    frame: mat('#e8eef6', { roughness: .4 }), handle: mat('#0a7bff'), tick: mat('#0a7bff'), white: mat('#ffffff') };
  const glass = new MeshStandardMaterial({ color: '#bfe0ff', transparent: true, opacity: .28, roughness: .1, depthWrite: false });

  const base = new Group();
  add(base, box(7.2, .3, 4.6, .2), m.rim, 0, -.2, 0);
  add(base, box(7, .1, 4.4, .15), m.base, 0, 0, 0);
  scene.add(base);

  // Three server racks with blinking lights.
  const racks = new Group();
  const lights: { material: MeshBasicMaterial; phase: number }[] = [];
  for (const x of [-1.55, 0, 1.55]) {
    const h = x === 0 ? 2.9 : 2.5;
    add(racks, box(1.3, h, 1.1, .08), m.rack, x, h / 2 + .05, -.4);
    add(racks, box(1.12, h - .2, .04, .03), m.face, x, h / 2 + .05, .17, false);
    for (let y = .4; y < h - .1; y += .42) {
      const material = new MeshBasicMaterial({ color: '#5fd0ff' });
      add(racks, box(.5, .07, .03, .01), material, x - .2, y, .2, false);
      lights.push({ material, phase: x * 3 + y * 5 });
    }
  }
  scene.add(racks);

  // Bugs: a round body, a head and six little legs that scuttle.
  const bugs = SPOTS.map(([x, y], index) => {
    const bug = new Group();
    const inner = new Group();
    add(inner, new SphereGeometry(.2, 14, 10), m.bug, 0, 0, 0).scale.set(1, 1.25, .6);
    add(inner, new SphereGeometry(.11, 10, 8), m.leg, 0, .26, 0);
    const legs = [-1, 1].flatMap(side => [-.1, .02, .14].map(ly => {
      const leg = add(inner, new CylinderGeometry(.018, .018, .26, 5), m.leg, side * .2, ly, 0, false);
      leg.rotation.z = side * 1.2;
      return leg;
    }));
    bug.add(inner);
    bug.position.set(x, y, .26);
    scene.add(bug);
    const tick = makeTick(kit, m.tick, m.white, .22);
    tick.position.set(x, y, .3);
    scene.add(tick);
    return { bug, inner, legs, tick, x, y, phase: index * 1.3 };
  });

  // The magnifier sweeps left to right across the rack fronts.
  const lens = new Group();
  add(lens, new TorusGeometry(.62, .09, 14, 40), m.frame, 0, 0, 0);
  add(lens, new CylinderGeometry(.6, .6, .04, 32), glass, 0, 0, 0, false).rotation.x = Math.PI / 2;
  const handle = add(lens, new CylinderGeometry(.1, .12, 1.1, 12), m.handle, .72, -.72, 0);
  handle.rotation.z = Math.PI / 4;
  scene.add(lens);

  let poked = -10;
  return {
    scene, camera: kit.camera, anchors: [], stillAt: 6.4,
    update(time, delta, pointer) {
      base.scale.setScalar(popIn(time, 0, .6));
      racks.scale.setScalar(popIn(time, .15));
      lights.forEach(({ material, phase }) => material.color.setStyle(Math.sin(time * 2.4 + phase) > -.3 ? '#5fd0ff' : '#1d4f86'));
      const c = time % LOOP;
      // Sweep: a lazy figure of eight across the front, from c = 2 to 7.
      const sweep = clamp01((c - 2) / 5);
      const lx = -2.4 + sweep * 4.8;
      const ly = 1.6 + Math.sin(sweep * Math.PI * 3) * .75;
      const lensShown = c < 7.6 ? popIn(c, 1.4, .5) : Math.max(.001, 1 - (c - 7.6) / .3);
      lens.position.set(lx, ly, 1.1);
      lens.rotation.z = Math.sin(time * 2) * .12;
      lens.scale.setScalar(lensShown * (1 + wobble(time - poked) * .25));
      bugs.forEach(({ bug, inner, legs, tick, x, y, phase }) => {
        // A bug is caught once the lens has passed over its spot.
        const caught = sweep > (x + 2.4) / 4.8 + .02 && c > 2 && c < 8.4;
        const scatter = Math.max(0, 1 - (time - poked)) * .35;
        bug.position.set(x + Math.sin(time * 1.7 + phase) * (.18 + scatter), y + Math.cos(time * 1.3 + phase) * (.14 + scatter), .26);
        bug.rotation.z = Math.atan2(Math.cos(time * 1.7 + phase), -Math.sin(time * 1.3 + phase) * .8);
        bug.scale.setScalar(caught ? .001 : popIn(c, .4 + phase * .2, .5));
        legs.forEach((leg, n) => { leg.rotation.y = Math.sin(time * 18 + n) * .5; });
        inner.position.y = Math.abs(Math.sin(time * 9 + phase)) * .03;
        tick.scale.setScalar(caught ? 1 : .001);
        tick.position.set(x, y, .3);
        tick.rotation.y = caught ? Math.sin(time * 2 + phase) * .4 : 0;
      });
      kit.follow(pointer, delta);
    },
    resize: kit.fit,
    setTheme(dark) {
      m.base.color = new Color(dark ? '#0b223b' : '#12365c');
      kit.sky.intensity = dark ? 1.4 : 1.8;
    },
    poke(time) { poked = time; },
  };
};
