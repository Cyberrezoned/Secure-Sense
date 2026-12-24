import {
  Box3, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, PlaneGeometry, ShadowMaterial,
  Shape, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import { backOut, clamp01, createKit, makeTick, makeTruck, popIn, squash, wobble } from './kit';
import { shieldShape } from './shield-shape';
import type { SceneWorld } from './types';

/** A single toy model that floats, turns and does a trick when tapped. Used as a badge beside headings. */

export type IconKind = 'truck' | 'shield' | 'screen' | 'lock' | 'magnifier' | 'maize' | 'pin' | 'coins' | 'cap'
  | 'robot' | 'chart' | 'camera' | 'cloud' | 'laptop' | 'rocket' | 'globe' | 'chat' | 'envelope' | 'video' | 'phone' | 'clipboard' | 'document'
  | 'megaphone' | 'trophy' | 'bulb' | 'key';

export function build(kind: IconKind): SceneWorld {
  const corners: Vector3[] = [];
  const kit = createKit({ focus: new Vector3(0, .9, 0), azimuth: .55, height: .42, corners }, 4);
  const { scene, mat, add, box } = kit;
  const c = {
    white: mat('#fffaf0'), maize: mat('#f2b84b'), brown: mat('#7f450a'), tyre: mat('#1f1a15'), glass: mat('#bfe0ff', { roughness: .3 }),
    blue: mat('#0a7bff'), navy: mat('#0b2a4d'), ink: mat('#192820'), lime: mat('#bdf35c'), lilac: mat('#cdb9f2'), plum: mat('#5c3878'),
    wood: mat('#c08a52'), leaf: mat('#3f8f4a'), red: mat('#e0523a'), gold: mat('#f2c14e', { roughness: .45, metalness: .3 }), steel: mat('#c9d3de', { roughness: .4, metalness: .4 }),
  };

  const model = new Group();
  const inner = new Group();
  model.add(inner);
  // Parts that do something extra when tapped.
  let trick = (_since: number) => {};
  // A small idle animation some models have, driven by the scene clock.
  let blink = (_time: number) => {};

  if (kind === 'truck') {
    const { truck, bed, wheels } = makeTruck(kit, { body: c.white, trim: c.maize, cab: c.maize, tyre: c.tyre, glass: c.glass });
    for (const x of [-.42, 0, .42]) add(bed, box(.32, .28, .32, .05), c.maize, x, .14, 0);
    truck.position.x = -.05;
    inner.add(truck);
    trick = since => { wheels.forEach(wheel => { wheel.rotation.z = -since * 20; }); };
  } else if (kind === 'shield') {
    add(inner, new ExtrudeGeometry(shieldShape(.95), { depth: .26, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 4, curveSegments: 20 }), c.blue, 0, 1, -.13);
    const tick = makeTick(kit, c.navy, c.white, .42);
    tick.position.set(0, .95, .22);
    inner.add(tick);
  } else if (kind === 'screen') {
    add(inner, box(1.9, 1.25, .14, .08), c.ink, 0, 1.2, 0);
    add(inner, box(1.72, 1.06, .04, .04), c.lilac, 0, 1.2, .08, false);
    add(inner, box(.18, .5, .14), c.ink, 0, .33, 0);
    add(inner, box(.9, .08, .5, .03), c.ink, 0, .06, 0);
    const play = new Shape();
    play.moveTo(-.18, -.25); play.lineTo(.28, 0); play.lineTo(-.18, .25); play.closePath();
    const disc = new CylinderGeometry(.38, .38, .1, 30);
    disc.rotateX(Math.PI / 2);
    const button = new Group();
    add(button, disc, c.lime);
    add(button, new ExtrudeGeometry(play, { depth: .06, bevelEnabled: false }), c.ink, 0, 0, .04, false);
    button.position.set(0, 1.2, .14);
    inner.add(button);
    trick = since => { button.scale.setScalar(1 + wobble(since) * .5); };
  } else if (kind === 'lock') {
    add(inner, box(1.3, 1.05, .6, .16), c.gold, 0, .55, 0);
    const shackle = new Group();
    add(shackle, new TorusGeometry(.42, .1, 14, 32, Math.PI), c.steel, 0, 0, 0);
    for (const x of [-.42, .42]) add(shackle, new CylinderGeometry(.1, .1, .35, 14), c.steel, x, -.17, 0);
    shackle.position.y = 1.25;
    inner.add(shackle);
    add(inner, new CylinderGeometry(.11, .11, .1, 16), c.ink, 0, .66, .3).rotation.x = Math.PI / 2;
    add(inner, box(.08, .26, .08, .02), c.ink, 0, .5, .3, false);
    // Tapping pops the lock open, then it snaps shut again.
    trick = since => {
      const open = Math.sin(clamp01(since / 1.2) * Math.PI);
      shackle.position.y = 1.25 + open * .35;
      shackle.rotation.y = open * 1.2;
    };
  } else if (kind === 'magnifier') {
    const lens = new Group();
    add(lens, new TorusGeometry(.62, .1, 14, 40), c.steel);
    const pane = new CylinderGeometry(.6, .6, .04, 32);
    pane.rotateX(Math.PI / 2);
    add(lens, pane, new MeshStandardMaterial({ color: '#bfe0ff', transparent: true, opacity: .3, roughness: .1, depthWrite: false }), 0, 0, 0, false);
    add(lens, new CylinderGeometry(.11, .13, 1, 12), c.blue, .7, -.7, 0).rotation.z = Math.PI / 4;
    lens.position.set(.1, 1.3, .2);
    inner.add(lens);
    const bug = new Group();
    add(bug, new SphereGeometry(.2, 14, 10), c.red, 0, 0, 0).scale.set(1, .6, 1.25);
    add(bug, new SphereGeometry(.1, 10, 8), c.ink, 0, 0, .26);
    bug.position.set(-.1, .15, 0);
    inner.add(bug);
    trick = since => { bug.position.x = -.1 + Math.sin(since * 14) * .3 * Math.exp(-since * 2); };
  } else if (kind === 'maize') {
    const cob = add(inner, new CapsuleGeometry(.32, 1.1, 6, 16), c.maize, 0, 1.05, 0);
    cob.rotation.z = .25;
    for (const side of [-1, 1]) {
      const husk = add(inner, new SphereGeometry(.42, 16, 12), c.leaf, side * .26, .6, 0);
      husk.scale.set(.45, 1.5, .5);
      husk.rotation.z = side * -.45 + .25;
    }
  } else if (kind === 'pin') {
    add(inner, new SphereGeometry(.6, 24, 18), c.red, 0, 1.45, 0);
    const point = new ConeGeometry(.45, .95, 24);
    point.rotateX(Math.PI);
    add(inner, point, c.red, 0, .78, 0);
    add(inner, new SphereGeometry(.24, 16, 12), c.white, 0, 1.5, .44, false);
  } else if (kind === 'coins') {
    for (let i = 0; i < 4; i++) add(inner, new CylinderGeometry(.55, .55, .16, 32), c.gold, (i % 2) * .06, .08 + i * .17, 0);
    const flip = add(inner, new CylinderGeometry(.55, .55, .16, 32), c.gold, 0, 1.6, 0);
    flip.rotation.x = Math.PI / 2;
    trick = since => { flip.position.y = 1.6 + Math.sin(clamp01(since / 1) * Math.PI) * 1; flip.rotation.y = clamp01(since / 1) * Math.PI * 6; };
  } else if (kind === 'robot') {
    // A friendly robot head that blinks, with an antenna that springs about.
    add(inner, box(1.4, 1.1, 1.1, .28), c.steel, 0, .75, 0);
    add(inner, box(1.1, .6, .06, .1), c.ink, 0, .8, .53, false);
    const eyes = [-.25, .25].map(x => add(inner, new SphereGeometry(.11, 14, 10), c.lime, x, .82, .58, false));
    add(inner, box(.4, .06, .04, .02), c.lime, 0, .6, .57, false);
    for (const x of [-.74, .74]) add(inner, new CylinderGeometry(.14, .14, .14, 16), c.blue, x, .75, 0).rotation.z = Math.PI / 2;
    const antenna = new Group();
    add(antenna, new CylinderGeometry(.03, .03, .4, 8), c.ink, 0, .2, 0);
    add(antenna, new SphereGeometry(.1, 12, 10), c.red, 0, .42, 0);
    antenna.position.y = 1.3;
    inner.add(antenna);
    blink = time => { eyes.forEach(eye => { eye.scale.y = (time % 3.2) < .12 ? .1 : 1; }); };
    trick = since => { antenna.rotation.z = wobble(since) * .9; };
  } else if (kind === 'chart') {
    // Abstract bars that grow in turn: an illustration, not data.
    const bars = [.6, 1, .8, 1.35].map((h, i) => {
      const bar = add(inner, box(.34, 1, .34, .05), [c.plum, c.blue, c.lime, c.maize][i], -.6 + i * .4, 0, 0);
      bar.geometry.translate(0, .5, 0);
      bar.userData.h = h;
      return bar;
    });
    add(inner, box(1.8, .06, .6, .02), c.ink, 0, .03, 0);
    blink = time => { bars.forEach((bar, i) => { bar.scale.y = bar.userData.h * (.85 + Math.sin(time * 1.6 + i) * .15); }); };
    trick = since => { bars.forEach((bar, i) => { bar.scale.y *= 1 + wobble(since - i * .08) * .5; }); };
  } else if (kind === 'camera') {
    add(inner, box(1.4, .9, .7, .14), c.ink, 0, .6, 0);
    add(inner, box(.45, .22, .5, .06), c.ink, -.35, 1.1, 0);
    const lens = new CylinderGeometry(.3, .34, .35, 24);
    lens.rotateX(Math.PI / 2);
    add(inner, lens, c.steel, .1, .6, .45);
    const glassFace = new CylinderGeometry(.22, .22, .02, 24);
    glassFace.rotateX(Math.PI / 2);
    add(inner, glassFace, c.blue, .1, .6, .63, false);
    const flash = add(inner, box(.22, .14, .04, .03), c.white, .45, 1.08, .2, false);
    trick = since => { flash.scale.setScalar(since >= 0 && since < .25 ? 2.4 : 1); (flash.material as MeshStandardMaterial).emissive.setStyle(since >= 0 && since < .25 ? '#ffffff' : '#000000'); };
  } else if (kind === 'cloud') {
    const sky = mat('#a9cdfa');
    for (const [x, y, r] of [[0, 1.05, .55], [.55, .9, .42], [-.55, .88, .42], [.25, 1.35, .38]]) add(inner, new SphereGeometry(r, 20, 14), sky, x, y, 0);
    add(inner, box(1.5, .3, .7, .15), sky, 0, .72, 0);
    const drops = [-.4, 0, .4].map(x => add(inner, new SphereGeometry(.08, 10, 8), c.blue, x, .3, 0, false));
    blink = time => { drops.forEach((drop, i) => { const t = (time * .9 + i * .33) % 1; drop.position.y = .45 - t * .45; drop.scale.setScalar(1 - t); }); };
  } else if (kind === 'laptop') {
    add(inner, box(1.7, .08, 1.1, .04), c.ink, 0, .04, 0);
    const lid = new Group();
    add(lid, box(1.7, 1.05, .06, .04), c.ink, 0, .52, 0);
    add(lid, box(1.55, .9, .02, .03), c.plum, 0, .52, .03, false);
    const lines = [0, 1, 2].map(i => { const line = add(lid, box(1, .07, .02, .01), i === 1 ? c.lime : c.white, -.55, .78 - i * .18, .05, false); line.geometry.translate(.5, 0, 0); return line; });
    lid.position.set(0, .08, -.55);
    lid.rotation.x = -.25;
    inner.add(lid);
    blink = time => { lines.forEach((line, i) => { line.scale.x = .05 + clamp01(((time % 3) - i * .5) / .5) * (.9 - i * .2); }); };
  } else if (kind === 'rocket') {
    const ship = new Group();
    add(ship, new CylinderGeometry(.32, .36, 1.2, 24), c.white, 0, .9, 0);
    add(ship, new ConeGeometry(.32, .5, 24), c.red, 0, 1.75, 0);
    const porthole = new CylinderGeometry(.12, .12, .06, 18);
    porthole.rotateX(Math.PI / 2);
    add(ship, porthole, c.blue, 0, 1.05, .33, false);
    for (const a of [0, 2.1, 4.2]) {
      const fin = add(ship, box(.06, .42, .34, .02), c.red, Math.cos(a) * .34, .45, Math.sin(a) * .34);
      fin.rotation.y = -a;
    }
    const flame = add(ship, new ConeGeometry(.2, .55, 16), mat('#ffb22e', { emissive: '#ff7a00', emissiveIntensity: .6 }), 0, .05, 0, false);
    flame.rotation.x = Math.PI;
    inner.add(ship);
    blink = time => { flame.scale.set(1, .8 + Math.sin(time * 30) * .2, 1); };
    // Tapping launches it out of sight; it drops back in a moment later.
    trick = since => {
      const t = clamp01(since / 1.6);
      ship.position.y = t <= 0 || t >= 1 ? 0 : t < .5 ? (t / .5) ** 2 * 6 : (1 - (t - .5) / .5) * 6;
      flame.scale.multiplyScalar(t > 0 && t < .5 ? 2.2 : 1);
    };
  } else if (kind === 'globe') {
    const planet = new Group();
    add(planet, new SphereGeometry(.72, 28, 20), c.blue, 0, 0, 0);
    for (const [x, y, z, s] of [[.35, .3, .5, .32], [-.4, -.1, .5, .28], [.1, -.45, .48, .22], [-.2, .45, -.5, .3]]) add(planet, new SphereGeometry(s, 12, 10), c.leaf, x, y, z).scale.set(1, .7, .5);
    planet.position.y = 1;
    inner.add(planet);
    const orbit = new Group();
    add(orbit, box(.26, .14, .14, .04), c.gold, 1.1, 0, 0);
    add(orbit, box(.06, .02, .4, .01), c.blue, 1.1, 0, 0, false);
    orbit.position.y = 1;
    orbit.rotation.z = .4;
    inner.add(orbit);
    blink = time => { planet.rotation.y = time * .6; orbit.rotation.y = -time * 1.4; };
  } else if (kind === 'chat') {
    add(inner, box(1.5, 1, .4, .3), c.lime, 0, 1, 0);
    const tail = new ConeGeometry(.2, .45, 4);
    tail.rotateZ(Math.PI * .8);
    add(inner, tail, c.lime, -.5, .45, 0);
    const dots = [-.38, 0, .38].map(x => add(inner, new SphereGeometry(.11, 14, 10), c.ink, x, 1, .2, false));
    blink = time => { dots.forEach((dot, i) => { dot.position.y = 1 + Math.max(0, Math.sin(time * 6 - i * .8)) * .14; }); };
  } else if (kind === 'envelope') {
    add(inner, box(1.6, 1, .16, .06), c.white, 0, .7, 0);
    const flap = new Shape();
    flap.moveTo(-.8, 0); flap.lineTo(.8, 0); flap.lineTo(0, -.55); flap.closePath();
    const lid = new Group();
    add(lid, new ExtrudeGeometry(flap, { depth: .04, bevelEnabled: false }), c.maize, 0, 0, 0, false);
    lid.position.set(0, 1.2, .08);
    inner.add(lid);
    const letter = add(inner, box(1.2, .8, .04, .02), c.lilac, 0, .75, 0, false);
    trick = since => {
      const open = Math.sin(clamp01(since / 1.4) * Math.PI);
      lid.rotation.x = -open * 2.6;
      letter.position.y = .75 + open * .7;
    };
  } else if (kind === 'video') {
    add(inner, box(1.2, .85, .8, .14), c.blue, -.15, .6, 0);
    const horn = new CylinderGeometry(.45, .2, .5, 4);
    horn.rotateZ(Math.PI / 2);
    horn.rotateX(Math.PI / 4);
    add(inner, horn, c.blue, .65, .6, 0);
    const light = add(inner, new SphereGeometry(.07, 10, 8), c.red, -.55, .9, .42, false);
    blink = time => { light.visible = Math.sin(time * 5) > -.2; };
  } else if (kind === 'phone') {
    const handset = new Group();
    add(handset, box(.7, 1.4, .14, .14), c.ink, 0, 0, 0);
    add(handset, box(.6, 1.15, .02, .08), c.lime, 0, .02, .08, false);
    handset.position.y = .9;
    inner.add(handset);
    blink = time => { const ring = (time % 3) < .6; handset.rotation.z = ring ? Math.sin(time * 40) * .12 : 0; };
  } else if (kind === 'clipboard') {
    add(inner, box(1.2, 1.6, .1, .06), c.wood, 0, .9, 0);
    add(inner, box(1, 1.3, .03, .03), c.white, 0, .82, .06, false);
    add(inner, box(.5, .18, .14, .05), c.steel, 0, 1.68, .02);
    const marks = [0, 1, 2].map(i => {
      const row = new Group();
      add(row, box(.5, .06, .02, .01), c.ink, .12, 0, 0, false);
      const tick = makeTick(kit, c.blue, c.white, .1);
      tick.position.x = -.3;
      row.add(tick);
      row.position.set(0, 1.2 - i * .3, .09);
      inner.add(row);
      return tick;
    });
    blink = time => { marks.forEach((mark, i) => { mark.scale.setScalar(popIn(time % 4, .3 + i * .4, .4)); }); };
  } else if (kind === 'document') {
    add(inner, box(1.2, 1.6, .08, .04), c.white, 0, .85, 0);
    for (let i = 0; i < 5; i++) add(inner, box(i === 4 ? .5 : .85, .06, .02, .01), c.steel, i === 4 ? -.17 : 0, 1.35 - i * .22, .05, false);
    const seal = makeTick(kit, c.gold, c.white, .22);
    seal.position.set(.35, .3, .07);
    inner.add(seal);
    trick = since => { seal.rotation.z = wobble(since) * 1.5; };
  } else if (kind === 'megaphone') {
    // A megaphone that pulses little sound rings; tapping makes it shout.
    const horn = new CylinderGeometry(.62, .22, 1.2, 28, 1, true);
    horn.rotateZ(-Math.PI / 2);
    add(inner, horn, c.red, -.15, 1, 0);
    add(inner, new CylinderGeometry(.24, .24, .3, 20), c.ink, -.85, 1, 0).rotation.z = Math.PI / 2;
    add(inner, box(.18, .5, .18, .06), c.ink, -.75, .62, 0);
    const rings = [0, 1, 2].map(() => { const ring = add(inner, new TorusGeometry(.5, .04, 8, 30), c.maize, .95, 1, 0, false); ring.rotation.y = Math.PI / 2; return ring; });
    let shout = 0;
    blink = time => { rings.forEach((ring, i) => { const t = (time * (.8 + shout) + i / 3) % 1; ring.position.x = .55 + t * .45; ring.scale.setScalar(.7 + t * .5); ring.visible = t < .9; }); };
    trick = since => { shout = since >= 0 && since < 1.2 ? 1.5 : 0; };
  } else if (kind === 'trophy') {
    add(inner, box(.9, .2, .6, .06), c.ink, 0, .1, 0);
    add(inner, new CylinderGeometry(.12, .2, .5, 16), c.gold, 0, .45, 0);
    const cup = new CylinderGeometry(.55, .3, .75, 28);
    add(inner, cup, c.gold, 0, 1.05, 0);
    for (const side of [-1, 1]) add(inner, new TorusGeometry(.22, .06, 10, 20), c.gold, side * .6, 1.1, 0).rotation.y = 0;
    const star = add(inner, new SphereGeometry(.14, 5, 2), c.white, 0, 1.75, 0, false);
    blink = time => { star.rotation.y = time * 2; star.scale.setScalar(1 + Math.max(0, Math.sin(time * 3)) * .4); };
    trick = since => { star.position.y = 1.75 + Math.sin(clamp01(since / 1) * Math.PI) * .8; };
  } else if (kind === 'bulb') {
    // A lightbulb that flickers on now and then; tapping switches it fully on.
    const glow = mat('#fff3b0', { emissive: '#ffd34d', emissiveIntensity: 0 });
    add(inner, new SphereGeometry(.6, 28, 20), glow, 0, 1.25, 0);
    add(inner, new CylinderGeometry(.3, .26, .4, 20), c.steel, 0, .55, 0);
    for (let i = 0; i < 3; i++) add(inner, new TorusGeometry(.29, .03, 8, 24), c.ink, 0, .45 + i * .12, 0, false).rotation.x = Math.PI / 2;
    add(inner, new SphereGeometry(.12, 12, 8), c.ink, 0, .3, 0);
    const material = glow as MeshStandardMaterial;
    let lit = 0;
    blink = time => { const idea = (time % 5) > 3.6 && (time % 5) < 4.6; material.emissiveIntensity = Math.max(lit, idea ? .9 : .05); };
    trick = since => { lit = since >= 0 && since < 2 ? 1.2 : 0; };
  } else if (kind === 'key') {
    // A key that turns in its lock when tapped.
    const turn = new Group();
    add(turn, new TorusGeometry(.38, .13, 14, 32), c.gold, 0, 0, 0);
    add(turn, box(1.1, .16, .16, .05), c.gold, .9, 0, 0);
    for (const x of [1.15, 1.35]) add(turn, box(.1, .24, .16, .03), c.gold, x, -.17, 0);
    turn.position.set(-.45, 1.05, 0);
    inner.add(turn);
    add(inner, box(.5, .7, .3, .1), c.ink, 1.05, 1.05, -.05);
    trick = since => { turn.rotation.x = backOut(clamp01(since / .8)) * Math.PI / 2 * (since < 1.6 ? 1 : Math.max(0, 1 - (since - 1.6) / .4)); };
  } else {
    add(inner, box(1.6, .1, 1.6, .03), c.ink, 0, .95, 0).rotation.y = Math.PI / 4;
    add(inner, new CylinderGeometry(.5, .58, .5, 20), c.ink, 0, .65, 0);
    add(inner, new SphereGeometry(.08, 10, 8), c.lime, 0, 1.04, 0);
    const tassel = add(inner, new CylinderGeometry(.03, .03, .55, 6), c.lime, .55, .78, .55);
    trick = since => { tassel.rotation.z = wobble(since) * 1.2; };
  }

  // Frame the model with room to hop, over a floor that only shows its shadow.
  const bounds = new Box3().setFromObject(model);
  // The model turns about half a radian each way, so frame the footprint it sweeps, plus a little hop.
  const reach = Math.max(Math.hypot(bounds.max.x, bounds.max.z), Math.hypot(bounds.min.x, bounds.min.z)) * .82;
  for (const x of [-reach, reach]) for (const z of [-reach, reach]) corners.push(new Vector3(x, 0, z), new Vector3(x, bounds.max.y + .25, z));
  const floor = new Mesh(new PlaneGeometry(8, 8), new ShadowMaterial({ opacity: .16 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(model, floor);
  const shadow = floor.material as ShadowMaterial;

  // Each badge has its own rhythm, so a row of them never moves in step.
  const phase = kind.length * .7;
  let poked = -10;
  return {
    scene, camera: kit.camera, anchors: [], stillAt: 1.5,
    update(time, delta, pointer) {
      model.scale.setScalar(popIn(time, .1, .7));
      const since = time - poked;
      const spin = since >= 0 && since < 1.1 ? backOut(clamp01(since / 1.1)) * Math.PI * 2 : 0;
      model.rotation.y = Math.sin(time * .6 + phase) * .5 + spin;
      const hop = Math.max(0, Math.sin(clamp01(since / .7) * Math.PI)) * .45;
      model.position.y = .06 + Math.abs(Math.sin(time * 1.4 + phase)) * .08 + hop;
      // Every few seconds a little boing.
      const beat = (time + phase) % 4.5;
      squash(inner, (beat < .4 ? Math.sin(beat / .4 * Math.PI) * .08 : 0) + wobble(since) * .12);
      blink(time);
      trick(since);
      kit.follow(pointer, delta);
    },
    resize: kit.fit,
    setTheme(dark) {
      shadow.opacity = dark ? .3 : .16;
      c.ink.color = new Color(dark ? '#33473b' : '#192820');
    },
    poke(time) { poked = time; },
  };
}
