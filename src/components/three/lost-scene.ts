import { Color, ConeGeometry, CylinderGeometry, Group, Shape, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { clamp01, createKit, makeTruck, popIn, roundedRect, slab, squash, strip, wobble } from './kit';
import type { SceneBuilder } from './types';

/** The 404 page: a lost truck circles a signpost that cannot decide, under a floating question mark. */

const LOOP = 10;

export const build: SceneBuilder = () => {
  const kit = createKit({
    focus: new Vector3(0, 1.2, 0), azimuth: .5, height: .5,
    corners: [-1, 1].flatMap(x => [-1, 1].flatMap(z => [new Vector3(x * 4.6, -.6, z * 4.6), new Vector3(x * 2, 5, z * .5)])),
  }, 8);
  const { scene, mat, add, box } = kit;
  const m = { ground: mat('#c3d1b3'), skirt: mat('#9aa98a'), road: mat('#0c5040'), dash: mat('#c5eb62'), white: mat('#ffffff'), lime: mat('#c5eb62'),
    tyre: mat('#1b211f'), glass: mat('#bfe0ff', { roughness: .3 }), wood: mat('#b98a4e'), sign: mat('#fffaf0'), cone: mat('#ff7a3d'), mark: mat('#0c5040') };

  const ground = new Group();
  add(ground, slab(roundedRect(new Shape(), 9.2, 9.2, 2.6), .5), m.skirt, 0, -.6, 0);
  add(ground, slab(roundedRect(new Shape(), 9.2, 9.2, 2.6), .1), m.ground, 0, -.1, 0);
  // A round road, and dashes around it.
  const road = new CylinderGeometry(3.2, 3.2, .04, 64);
  add(ground, road, m.road, 0, 0, 0, false);
  add(ground, new CylinderGeometry(2.1, 2.1, .06, 48), m.ground, 0, .01, 0, false);
  for (let i = 0; i < 20; i++) {
    const angle = i / 20 * Math.PI * 2;
    const dash = add(ground, strip(.36, .07), m.dash, Math.cos(angle) * 2.65, .04, Math.sin(angle) * 2.65, false);
    dash.rotation.y = -angle + Math.PI / 2;
  }
  for (const [x, z] of [[3.9, 3.6], [-3.8, 3.7], [3.7, -3.8]]) {
    add(ground, new ConeGeometry(.22, .55, 14), m.cone, x, .28, z);
    add(ground, box(.5, .06, .5, .02), m.cone, x, .03, z);
  }
  scene.add(ground);

  // The signpost, with three arrows that keep changing their mind.
  const post = new Group();
  add(post, new CylinderGeometry(.08, .1, 2.6, 10), m.wood, 0, 1.3, 0);
  const arrows = [0, 1, 2].map(index => {
    const arm = new Group();
    add(arm, box(1.1, .3, .08, .04), m.sign, .45, 0, 0);
    const point = new ConeGeometry(.2, .3, 4);
    point.rotateZ(-Math.PI / 2);
    add(arm, point, m.sign, 1.1, 0, 0).rotation.x = Math.PI / 4;
    arm.position.y = 2.25 - index * .42;
    post.add(arm);
    return arm;
  });
  scene.add(post);

  // A question mark made of a bent tube, a stem and a dot.
  const question = new Group();
  const hook = add(question, new TorusGeometry(.42, .13, 14, 36, Math.PI * 1.45), m.lime, 0, .5, 0);
  hook.rotation.z = -Math.PI * .45;
  add(question, new CylinderGeometry(.13, .13, .35, 14), m.lime, 0, -.05, 0);
  add(question, new SphereGeometry(.15, 16, 12), m.lime, 0, -.55, 0);
  question.position.set(0, 4.2, 0);
  scene.add(question);

  const { truck, body, wheels } = makeTruck(kit, { body: m.white, trim: m.lime, cab: m.lime, tyre: m.tyre, glass: m.glass });
  truck.scale.setScalar(.85);
  scene.add(truck);

  let poked = -10;
  let lap = 0;
  return {
    scene, camera: kit.camera, anchors: [], stillAt: 3,
    update(time, delta, pointer) {
      ground.scale.setScalar(popIn(time, 0, .6));
      post.scale.setScalar(popIn(time, .2));
      question.scale.setScalar(popIn(time, .5) * (1 + wobble(time - poked) * .3));
      truck.visible = time > .6;
      const c = time % LOOP;
      // Drive a lap, then stop and look both ways.
      const driving = c < 6.5;
      if (driving) lap += delta * .9;
      const angle = lap;
      truck.position.set(Math.cos(angle) * 2.65, 0, Math.sin(angle) * 2.65);
      const looking = driving ? 0 : Math.sin((c - 6.5) * 3.2) * .5 * (1 - clamp01((c - 9.4) / .6));
      truck.rotation.y = -angle - Math.PI / 2 + looking;
      wheels.forEach(wheel => { if (driving) wheel.rotation.z -= delta * 7; });
      const hop = Math.max(0, Math.sin(clamp01((time - poked) / .55) * Math.PI)) * .8;
      body.position.y = (driving ? Math.abs(Math.sin(time * 9)) * .03 : 0) + hop;
      squash(body, driving ? 0 : Math.sin((c - 6.5) * 6.4) * .03);
      arrows.forEach((arm, index) => { arm.rotation.y = Math.sin(time * (.8 + index * .35) + index * 2) * 2.4 + wobble(time - poked) * 2; });
      question.position.y = 4.2 + Math.sin(time * 1.6) * .2;
      question.rotation.y = Math.sin(time * .9) * .7;
      kit.follow(pointer, delta);
    },
    resize: kit.fit,
    setTheme(dark) {
      m.ground.color = new Color(dark ? '#1b4a3b' : '#c3d1b3');
      m.skirt.color = new Color(dark ? '#123528' : '#9aa98a');
      m.road.color = new Color(dark ? '#0a2a21' : '#0c5040');
      kit.sky.intensity = dark ? 1.25 : 1.7;
    },
    poke(time) { poked = time; },
  };
};
