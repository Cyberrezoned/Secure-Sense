import { Color, CylinderGeometry, ExtrudeGeometry, Group, MeshBasicMaterial, Shape, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { clamp01, createKit, popIn, squash, wobble } from './kit';
import type { SceneBuilder } from './types';

/** SuleZeen Academy: a creator's desk. The laptop types code, the phone records and the ideas orbit overhead. */

export const build: SceneBuilder = () => {
  const kit = createKit({
    focus: new Vector3(0, 1.7, 0), azimuth: .42, height: .42,
    corners: [-1, 1].flatMap(x => [-1, 1].flatMap(z => [new Vector3(x * 4.6, -.4, z * 4.6), new Vector3(x * 4, 5.2, z * 2)])),
  }, 8);
  const { scene, mat, add, box } = kit;
  const m = {
    floor: mat('#e9eedc'), skirt: mat('#c9d3b4'), ink: mat('#192820'), lime: mat('#bdf35c'), plum: mat('#5c3878'), lilac: mat('#cdb9f2'),
    peach: mat('#ffba98'), wood: mat('#d4a373'), white: mat('#fbfaf5'), pot: mat('#e07a5f'), leaf: mat('#2f7d5b'), bulb: mat('#ffe27a', { emissive: '#ffcf3a', emissiveIntensity: .25 }),
  };
  const recording = new MeshBasicMaterial({ color: '#ff4d4d' });
  const ring = new MeshBasicMaterial({ color: '#fff8e6' });

  const floor = new Group();
  add(floor, new CylinderGeometry(4.6, 4.6, .38, 64), m.skirt, 0, -.2, 0);
  add(floor, new CylinderGeometry(4.6, 4.6, .06, 64), m.floor, 0, .02, 0);
  scene.add(floor);

  // Desk, laptop with typing lines, a plant and a mug.
  const desk = new Group();
  add(desk, box(4.4, .14, 1.9, .05), m.wood, 0, 1.4, 0);
  for (const x of [-2, 2]) for (const z of [-.8, .8]) add(desk, box(.12, 1.35, .12, .03), m.ink, x, .68, z);
  add(desk, box(1.5, .06, 1, .03), m.ink, -.4, 1.5, .2);
  const screen = new Group();
  add(screen, box(1.5, 1, .06, .04), m.ink, 0, .5, 0);
  add(screen, box(1.36, .86, .02, .03), m.lilac, 0, .5, .035, false);
  const lines = [0, 1, 2, 3, 4].map(row => {
    const line = add(screen, box(1, .07, .02, .01), row % 2 ? m.lime : m.white, -.08, .78 - row * .14, .05, false);
    line.geometry.translate(.5, 0, 0);
    line.position.x = -.6 + (row === 2 || row === 3 ? .12 : 0);
    return line;
  });
  screen.position.set(-.4, 1.52, -.3);
  screen.rotation.x = -.12;
  desk.add(screen);
  const plant = new Group();
  add(plant, new CylinderGeometry(.2, .16, .32, 16), m.pot, 0, .16, 0);
  for (let i = 0; i < 5; i++) {
    const blade = add(plant, new SphereGeometry(.13, 10, 8), m.leaf, Math.cos(i * 1.26) * .1, .45 + (i % 2) * .1, Math.sin(i * 1.26) * .1);
    blade.scale.set(.6, 1.8, .6);
    blade.rotation.z = Math.cos(i * 1.26) * .5;
    blade.rotation.x = Math.sin(i * 1.26) * -.5;
  }
  plant.position.set(1.65, 1.47, -.45);
  desk.add(plant);
  const mug = add(desk, new CylinderGeometry(.16, .14, .32, 16), m.peach, 1.25, 1.63, .45);
  scene.add(desk);

  // A phone on a little tripod, recording, and a ring light behind it.
  const phone = new Group();
  for (const angle of [0, 2.1, 4.2]) {
    const leg = add(phone, new CylinderGeometry(.025, .025, 1.5, 6), m.ink, Math.cos(angle) * .25, .72, Math.sin(angle) * .25);
    leg.rotation.set(Math.sin(angle) * .17, 0, -Math.cos(angle) * .17);
  }
  add(phone, box(.42, .78, .06, .05), m.ink, 0, 1.85, 0);
  add(phone, box(.36, .7, .02, .04), m.plum, 0, 1.85, -.04, false);
  const dot = add(phone, new SphereGeometry(.05, 10, 8), recording, .12, 2.15, .04, false);
  const halo = add(phone, new TorusGeometry(.62, .06, 12, 48), ring, 0, 1.85, -.35, false);
  phone.position.set(3, 0, 1.2);
  phone.rotation.y = -Math.PI / 2 - .5;
  scene.add(phone);

  // Ideas that orbit the desk: play, lightbulb, cap, code and a heart.
  const ideas = new Group();
  const play = new Group();
  const playFace = new CylinderGeometry(.42, .42, .12, 32);
  playFace.rotateX(Math.PI / 2);
  add(play, playFace, m.lime);
  const triangle = new Shape();
  triangle.moveTo(-.14, -.2); triangle.lineTo(.22, 0); triangle.lineTo(-.14, .2); triangle.closePath();
  add(play, new ExtrudeGeometry(triangle, { depth: .06, bevelEnabled: false }), m.ink, 0, 0, .05, false);
  const bulb = new Group();
  add(bulb, new SphereGeometry(.32, 20, 16), m.bulb, 0, .12, 0);
  add(bulb, new CylinderGeometry(.14, .14, .22, 14), m.ink, 0, -.24, 0);
  const cap = new Group();
  add(cap, box(.8, .06, .8, .02), m.ink, 0, .14, 0).rotation.y = Math.PI / 4;
  add(cap, new CylinderGeometry(.26, .3, .24, 16), m.ink, 0, 0, 0);
  add(cap, new SphereGeometry(.06, 8, 6), m.lime, .3, .1, .3);
  const code = new Group();
  for (const side of [-1, 1]) {
    add(code, box(.08, .32, .08, .03), m.plum, side * .32, .1, 0, false).rotation.z = side * .6;
    add(code, box(.08, .32, .08, .03), m.plum, side * .32, -.12, 0, false).rotation.z = -side * .6;
  }
  add(code, box(.08, .55, .08, .03), m.peach, 0, 0, 0, false).rotation.z = -.35;
  const heart = new Group();
  const heartShape = new Shape();
  heartShape.moveTo(0, -.3); heartShape.bezierCurveTo(-.5, .05, -.3, .42, 0, .18); heartShape.bezierCurveTo(.3, .42, .5, .05, 0, -.3);
  add(heart, new ExtrudeGeometry(heartShape, { depth: .14, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 3 }), m.peach, 0, 0, -.07);
  const orbiters = [play, bulb, cap, code, heart];
  orbiters.forEach(item => ideas.add(item));
  scene.add(ideas);

  let poked = -10;
  return {
    scene, camera: kit.camera, anchors: [], stillAt: 5.3,
    update(time, delta, pointer) {
      floor.scale.setScalar(popIn(time, 0, .6));
      desk.scale.setScalar(popIn(time, .2));
      phone.scale.setScalar(popIn(time, .4));
      // Lines type themselves in, then clear and start again.
      const typing = time % 6;
      lines.forEach((line, index) => { line.scale.x = .001 + clamp01((typing - index * .7) / .6) * (index === 4 ? .45 : .8 - (index % 3) * .15); });
      dot.visible = Math.sin(time * 5) > -.2;
      halo.scale.setScalar(1 + Math.sin(time * 2) * .03);
      mug.rotation.y = time * .5;
      squash(desk, wobble(time - poked) * .08);
      const spin = 1 + clamp01(1.5 - (time - poked)) * 3;
      orbiters.forEach((item, index) => {
        const angle = time * .35 * spin + index * (Math.PI * 2 / orbiters.length);
        item.position.set(Math.cos(angle) * 3.4, 3.4 + Math.sin(time * 1.6 + index) * .3 + (index % 2) * .5, Math.sin(angle) * 2.2);
        item.rotation.y = time * (index % 2 ? 1.1 : -.8);
        item.scale.setScalar(popIn(time, .6 + index * .15));
      });
      // The cap gets thrown in the air when the scene is poked.
      const toss = clamp01((time - poked) / 1.1);
      cap.position.y += Math.sin(toss * Math.PI) * 1.4;
      cap.rotation.x = toss * Math.PI * 2;
      bulb.scale.multiplyScalar(1 + Math.max(0, Math.sin(time * 2.4)) * .1);
      kit.follow(pointer, delta);
    },
    resize: kit.fit,
    setTheme(dark) {
      m.floor.color = new Color(dark ? '#2a3a30' : '#e9eedc');
      m.skirt.color = new Color(dark ? '#1c2a22' : '#c9d3b4');
      m.ink.color = new Color(dark ? '#33473b' : '#192820');
      kit.sky.intensity = dark ? 1.25 : 1.7;
    },
    poke(time) { poked = time; },
  };
};
