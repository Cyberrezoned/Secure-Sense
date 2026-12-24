import { CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, Group, SphereGeometry, Vector3 } from 'three';
import { clamp01, createKit, popIn, squash, wobble } from './kit';
import type { SceneBuilder } from './types';

/** Contact pages: paper planes loop around and land in the mailbox, while a chat bubble types. */

const LOOP = 8;

export const build: SceneBuilder = () => {
  const kit = createKit({
    focus: new Vector3(0, 1.8, 0), azimuth: .5, height: .36,
    corners: [-1, 1].flatMap(x => [-1, 1].flatMap(z => [new Vector3(x * 3.8, -.5, z * 3.8), new Vector3(x * 3.6, 5, z * .5)])),
  }, 7);
  const { scene, mat, add, box } = kit;
  const m = { grass: mat('#c3d1b3'), soil: mat('#8a7a63'), post: mat('#3b3027'), box: mat('#0c5040'), flag: mat('#ff5a4e'), paper: mat('#fffdf6'),
    bubble: mat('#ffffff'), dots: mat('#192820'), leaf: mat('#2f7d5b'), letter: mat('#f2b84b') };

  const ground = new Group();
  add(ground, new CylinderGeometry(3.8, 3.5, .5, 48), m.soil, 0, -.3, 0);
  add(ground, new CylinderGeometry(3.8, 3.8, .1, 48), m.grass, 0, 0, 0);
  for (const [x, z, s] of [[-2.6, -1.4, 1], [2.7, -1.2, .8], [-2.3, 1.9, .7]]) {
    add(ground, new CylinderGeometry(.07, .09, .5, 8), m.post, x, .3, z);
    add(ground, new SphereGeometry(.5 * s, 16, 12), m.leaf, x, .8 + .1 * s, z).scale.y = 1.2;
  }
  scene.add(ground);

  // The mailbox: a post, a body with a rounded top, and a flag that flips up.
  const mailbox = new Group();
  const body = new Group();
  add(mailbox, box(.22, 1.6, .22, .04), m.post, 0, .8, 0);
  add(body, box(1.5, .7, .9, .08), m.box, 0, .35, 0);
  const lid = new CylinderGeometry(.45, .45, 1.5, 24, 1, false, 0, Math.PI);
  lid.rotateZ(Math.PI / 2);
  add(body, lid, m.box, 0, .7, 0).rotation.x = Math.PI / 2;
  add(body, new CylinderGeometry(.42, .42, .04, 24), m.post, .76, .55, 0).rotation.z = Math.PI / 2;
  const flag = new Group();
  add(flag, box(.06, .7, .06, .02), m.flag, 0, .35, 0);
  add(flag, box(.06, .26, .36, .03), m.flag, 0, .57, .18);
  flag.position.set(-.3, .45, .48);
  body.add(flag);
  body.position.y = 1.6;
  mailbox.add(body);
  mailbox.position.set(.6, 0, .2);
  scene.add(mailbox);

  // Paper planes: a folded dart that follows a loop and dives into the box.
  const plane = () => {
    const dart = new Group();
    const shape = new ConeGeometry(.3, 1, 3);
    shape.rotateZ(-Math.PI / 2);
    add(dart, shape, m.paper, 0, 0, 0).scale.set(1, .25, 1);
    add(dart, box(.6, .03, .02, .01), m.paper, -.1, -.06, 0, false);
    scene.add(dart);
    return dart;
  };
  const planes = [plane(), plane()];
  const path = new CatmullRomCurve3([
    new Vector3(-3.4, 3.4, 1.6), new Vector3(-1, 4.4, 2.4), new Vector3(2.4, 3.6, 1.8), new Vector3(2.6, 4.2, -1.6), new Vector3(-.4, 4.6, -1.8),
    new Vector3(-1.6, 3.2, .6), new Vector3(-.4, 2.5, .2), new Vector3(1.3, 2, .2),
  ]);

  // A chat bubble with three typing dots.
  const chat = new Group();
  add(chat, box(1.6, 1, .4, .3), m.bubble, 0, 0, 0);
  const tail = new ConeGeometry(.2, .45, 4);
  tail.rotateZ(Math.PI * .8);
  add(chat, tail, m.bubble, -.55, -.55, 0);
  const dots = [-.4, 0, .4].map(x => add(chat, new SphereGeometry(.12, 14, 10), m.dots, x, 0, .2, false));
  chat.position.set(-1.9, 3.1, -.6);
  scene.add(chat);
  const letter = add(scene, box(.5, .34, .05, .02), m.letter, 0, 0, 0);

  let poked = -10;
  return {
    scene, camera: kit.camera, anchors: [], stillAt: 3.4,
    update(time, delta, pointer) {
      ground.scale.setScalar(popIn(time, 0, .6));
      mailbox.scale.setScalar(popIn(time, .2));
      chat.scale.setScalar(popIn(time, .5));
      const c = time % LOOP;
      planes.forEach((dart, index) => {
        const at = clamp01(((c - index * 1.3) % LOOP) / 5.6);
        const inFlight = at > 0 && at < 1;
        dart.visible = inFlight;
        if (!inFlight) return;
        dart.position.copy(path.getPointAt(at));
        const ahead = path.getPointAt(Math.min(1, at + .01));
        dart.lookAt(ahead);
        dart.rotateY(-Math.PI / 2);
        dart.rotateX(Math.sin(at * 12) * .4);
        dart.scale.setScalar(1 - clamp01((at - .92) / .08) * .9);
      });
      // When the second plane lands, the box gulps and the flag flips up.
      const gulp = (c - 1.3 - 5.6);
      squash(body, (gulp > 0 && gulp < .4 ? -Math.sin(gulp / .4 * Math.PI) * .2 : 0) + wobble(time - poked) * .15);
      const up = gulp > 0 ? clamp01(gulp / .3) * (1 - clamp01((c - 7.6) / .3)) : 0;
      flag.rotation.z = -up * Math.PI / 2 + Math.sin(clamp01((time - poked) / .8) * Math.PI * 3) * .6 * (1 - clamp01((time - poked) / .8));
      letter.visible = gulp > .1 && gulp < 1;
      letter.position.set(mailbox.position.x, 2.6 + clamp01((gulp - .1) / .9) * 1.4, mailbox.position.z);
      letter.rotation.y = gulp * 6;
      dots.forEach((dot, index) => { dot.position.y = Math.max(0, Math.sin(time * 6 - index * .8)) * .16; });
      chat.position.y = 3.1 + Math.sin(time * 1.3) * .12;
      chat.rotation.z = Math.sin(time * .9) * .05 + wobble(time - poked - .1) * .3;
      kit.follow(pointer, delta);
    },
    resize: kit.fit,
    setTheme(dark, accent) {
      if (accent) m.box.color = new Color().setStyle(accent);
      m.grass.color = new Color(dark ? '#2a3a2e' : '#c3d1b3');
      m.soil.color = new Color(dark ? '#3b3027' : '#8a7a63');
      m.bubble.color = new Color(dark ? '#eef0e4' : '#ffffff');
      kit.sky.intensity = dark ? 1.25 : 1.7;
    },
    poke(time) { poked = time; },
  };
};
