import { Color, ConeGeometry, CylinderGeometry, Group, Shape, SphereGeometry, Vector3 } from 'three';
import { clamp01, createKit, makeTick, popIn, roundedRect, slab, squash, wobble } from './kit';
import type { SceneBuilder } from './types';

/** Free courses: books drop onto a stack one lesson at a time, then the idea lights up. */

const LOOP = 11;
const COLOURS = ['#5c3878', '#bdf35c', '#ffba98', '#0a7bff', '#f2b84b', '#192820'];

export const build: SceneBuilder = () => {
  const kit = createKit({
    focus: new Vector3(0, 1.6, 0), azimuth: .65, height: .45,
    corners: [-1, 1].flatMap(x => [-1, 1].flatMap(z => [new Vector3(x * 3.3, -.4, z * 2.9), new Vector3(x * 2.4, 4.6, z * .5)])),
  }, 7);
  const { scene, mat, add, box } = kit;
  const m = { floor: mat('#f1f3ea'), skirt: mat('#d5dbcd'), page: mat('#fffdf6'), pencil: mat('#f2b84b'), tip: mat('#e8c9a0'), lead: mat('#192820'),
    bulb: mat('#ffe27a', { emissive: '#ffcf3a', emissiveIntensity: 0 }), base: mat('#192820'), tick: mat('#5c3878'), white: mat('#ffffff') };

  const floor = new Group();
  add(floor, slab(roundedRect(new Shape(), 6.6, 5.8, 1.4), .4), m.skirt, 0, -.42, 0);
  add(floor, slab(roundedRect(new Shape(), 6.6, 5.8, 1.4), .06), m.floor, 0, -.04, 0);
  scene.add(floor);

  // Six books, each with a cover and a block of pages.
  const books = COLOURS.map((colour, index) => {
    const book = new Group();
    const inner = new Group();
    const cover = mat(colour);
    add(inner, box(2.6, .4, 1.85, .06), cover, 0, .2, 0);
    add(inner, box(2.42, .3, 1.76, .02), m.page, .1, .2, 0, false);
    book.add(inner);
    book.userData = { inner, turn: (index % 2 ? 1 : -1) * (.12 + index * .04), x: (index % 3 - 1) * .1 };
    scene.add(book);
    return book;
  });

  // A pencil that circles the stack, and the lightbulb that waits on top.
  const pencil = new Group();
  add(pencil, new CylinderGeometry(.09, .09, 1.5, 6), m.pencil, 0, 0, 0);
  add(pencil, new ConeGeometry(.09, .28, 6), m.tip, 0, .89, 0);
  add(pencil, new ConeGeometry(.035, .1, 6), m.lead, 0, 1.0, 0);
  pencil.rotation.z = -1.1;
  const pencilOrbit = new Group();
  pencilOrbit.add(pencil);
  pencil.position.set(2.2, 0, 0);
  scene.add(pencilOrbit);
  const bulb = new Group();
  add(bulb, new SphereGeometry(.42, 22, 16), m.bulb, 0, .62, 0);
  add(bulb, new CylinderGeometry(.18, .18, .3, 14), m.base, 0, .12, 0);
  scene.add(bulb);
  const ticks = [0, 1, 2].map(index => {
    const tick = makeTick(kit, m.tick, m.white, .32);
    tick.position.set(-2.5, .9 + index * .9, .6);
    scene.add(tick);
    return tick;
  });

  let poked = -10;
  return {
    scene, camera: kit.camera, anchors: [], stillAt: 7.6,
    update(time, delta, pointer) {
      floor.scale.setScalar(popIn(time, 0, .6));
      const c = time % LOOP;
      const clear = clamp01((c - 9.9) / .5);
      books.forEach((book, index) => {
        const start = .4 + index * .75;
        const fall = clamp01((c - start) / .45);
        const rest = index * .4;
        book.position.set(book.userData.x, rest + (1 - fall * fall) * 5 + clear * 6, 0);
        book.rotation.y = book.userData.turn + (1 - fall) * 1.2;
        book.visible = fall > 0 && clear < 1;
        // Land with a squash, then wobble when the scene is poked.
        const landed = c - start - .45;
        squash(book.userData.inner, (landed > 0 && landed < .35 ? -Math.sin(landed / .35 * Math.PI) * .3 : 0) + wobble(time - poked - index * .05) * .2);
      });
      const top = COLOURS.length * .4;
      const lit = clamp01((c - 5.2) / .4) * (1 - clear);
      bulb.position.y = top + (c > 5 ? 0 : 3) + clear * 6;
      bulb.scale.setScalar(c < 5 ? .001 : popIn(c, 5, .6));
      bulb.rotation.z = Math.sin(time * 3) * .12 * lit;
      m.bulb.emissiveIntensity = lit * (.7 + Math.sin(time * 4) * .2);
      ticks.forEach((tick, index) => {
        tick.scale.setScalar(c > 9.8 ? .001 : popIn(c, 5.7 + index * .3, .5));
        tick.rotation.y = Math.sin(time * 1.3 + index) * .6;
        tick.position.y = .9 + index * .9 + Math.sin(time * 2 + index) * .1;
      });
      pencilOrbit.rotation.y = time * (.7 + clamp01(1.4 - (time - poked)) * 4);
      pencilOrbit.position.y = 1.4 + Math.sin(time * 1.5) * .3;
      kit.follow(pointer, delta);
    },
    resize: kit.fit,
    setTheme(dark) {
      m.floor.color = new Color(dark ? '#25352c' : '#f1f3ea');
      m.skirt.color = new Color(dark ? '#18241d' : '#d5dbcd');
      kit.sky.intensity = dark ? 1.25 : 1.7;
    },
    poke(time) { poked = time; },
  };
};
