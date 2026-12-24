import { Color, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, MeshBasicMaterial, QuadraticBezierCurve3, Shape, SphereGeometry, TubeGeometry, Vector3 } from 'three';
import { clamp01, createKit, makeTick, makeTruck, popIn, wobble } from './kit';
import { shieldShape } from './shield-shape';
import type { SceneBuilder } from './types';

/** The SuleZeen group: three floating islands, one per business, linked to a shared core. */

export const build: SceneBuilder = () => {
  const kit = createKit({
    focus: new Vector3(0, 1.4, 0), azimuth: .32, height: .38, narrowAzimuth: .32,
    corners: [-1, 1].flatMap(x => [-1, 1].flatMap(z => [new Vector3(x * 8.4, -2.4, z * 3), new Vector3(x * 7.6, 4.8, z * 1)])),
  }, 10);
  const { scene, mat, add, box } = kit;
  const m = {
    grass: mat('#c3d1b3'), rock: mat('#8a7a63'), white: mat('#ffffff'), green: mat('#0c5040'), lime: mat('#c5eb62'), maize: mat('#f2b84b'),
    brown: mat('#7f450a'), navy: mat('#0b2a4d'), blue: mat('#0a7bff'), ink: mat('#192820'), lilac: mat('#cdb9f2'), tyre: mat('#1b211f'),
    glass: mat('#bfe0ff', { roughness: .3 }), plum: mat('#5c3878'),
  };

  // A floating island: a grassy top over a rocky point.
  const island = (radius: number, top: typeof m.grass) => {
    const land = new Group();
    add(land, new CylinderGeometry(radius, radius * .96, .4, 40), top, 0, -.2, 0);
    const point = new ConeGeometry(radius * .9, radius * 1.1, 9);
    point.rotateX(Math.PI);
    add(land, point, m.rock, 0, -.4 - radius * .55, 0);
    return land;
  };

  // Logistics: a truck carrying maize, beside a silo.
  const logistics = island(2.2, m.grass);
  const { truck, bed, wheels } = makeTruck(kit, { body: m.white, trim: m.maize, cab: m.maize, tyre: m.tyre, glass: m.glass });
  for (const x of [-.4, 0, .4]) add(bed, box(.3, .26, .3, .05), m.maize, x, .13, 0);
  truck.position.set(-.3, 0, .6);
  logistics.add(truck);
  add(logistics, new CylinderGeometry(.42, .42, 1.6, 20), m.white, .9, .8, -.9);
  add(logistics, new SphereGeometry(.42, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), m.brown, .9, 1.6, -.9);
  logistics.position.set(-5.6, 0, .6);

  // ZeenTheCyber: a server rack under a turning shield.
  const cyber = island(2.2, m.grass);
  add(cyber, box(1.1, 1.8, .9), m.navy, 0, .9, -.3);
  const leds = [0, 1, 2, 3].map(row => add(cyber, box(.7, .08, .03, .01), new MeshBasicMaterial({ color: '#5fd0ff' }), 0, .45 + row * .38, .16, false));
  const shield = new Group();
  add(shield, new ExtrudeGeometry(shieldShape(.62), { depth: .18, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3, curveSegments: 18 }), m.blue, 0, 0, -.09);
  const tick = makeTick(kit, m.blue, m.white, .34);
  tick.position.z = .12;
  shield.add(tick);
  shield.position.set(0, 2.8, -.3);
  cyber.add(shield);
  cyber.position.set(0, 1, -1.6);

  // Academy: a screen with a play button and a stack of books.
  const academy = island(2.2, m.grass);
  add(academy, box(2, 1.3, .14, .08), m.ink, 0, 1.2, -.5);
  add(academy, box(1.8, 1.1, .04, .04), m.lilac, 0, 1.2, -.42, false);
  add(academy, box(.2, .55, .14), m.ink, 0, .28, -.5);
  const play = new Shape();
  play.moveTo(-.2, -.27); play.lineTo(.3, 0); play.lineTo(-.2, .27); play.closePath();
  const playButton = new Group();
  const disc = new CylinderGeometry(.42, .42, .1, 30);
  disc.rotateX(Math.PI / 2);
  add(playButton, disc, m.ink);
  add(playButton, new ExtrudeGeometry(play, { depth: .06, bevelEnabled: false }), m.lime, 0, 0, .04, false);
  playButton.position.set(0, 1.2, -.3);
  academy.add(playButton);
  ['#5c3878', '#bdf35c', '#ffba98'].forEach((colour, index) => add(academy, box(.8, .18, .6, .03), mat(colour), .9, .09 + index * .18, .8).rotation.y = index * .3);
  academy.position.set(5.6, 0, .6);

  const islands = [logistics, cyber, academy];
  scene.add(...islands);

  // Links between the islands, with goods and data travelling along them.
  const linkMaterial = new MeshBasicMaterial({ color: '#0c5040', transparent: true, opacity: .35 });
  const runner = new MeshBasicMaterial({ color: '#c5eb62' });
  const pairs: [Vector3, Vector3][] = [
    [new Vector3(-4, .1, .4), new Vector3(-1.4, 1.1, -1.3)],
    [new Vector3(1.4, 1.1, -1.3), new Vector3(4, .1, .4)],
    [new Vector3(-3.6, -.1, 1.6), new Vector3(3.6, -.1, 1.6)],
  ];
  const links = pairs.map(([from, to], index) => {
    const lift = from.clone().add(to).multiplyScalar(.5).setY(Math.max(from.y, to.y) + (index === 2 ? .8 : 1.6));
    const curve = new QuadraticBezierCurve3(from, lift, to);
    add(scene, new TubeGeometry(curve, 40, .035, 6, false), linkMaterial, 0, 0, 0, false);
    const dots = [0, 1, 2].map(() => add(scene, new SphereGeometry(.1, 10, 8), runner, 0, 0, 0, false));
    return { curve, dots };
  });

  let poked = -10;
  return {
    scene, camera: kit.camera, stillAt: 6,
    anchors: [new Vector3(-5.6, 2.6, .6), new Vector3(0, 4.9, -1.6), new Vector3(5.6, 2.6, .6)],
    update(time, delta, pointer) {
      islands.forEach((land, index) => {
        land.scale.setScalar(popIn(time, .1 + index * .2));
        const hop = Math.max(0, Math.sin(clamp01((time - poked - index * .18) / .5) * Math.PI));
        land.position.y = (index === 1 ? 1 : 0) + Math.sin(time * .9 + index * 2.1) * .18 + hop * .8;
        land.rotation.y = Math.sin(time * .4 + index) * .08 + wobble(time - poked - index * .18) * .3;
      });
      wheels.forEach(wheel => { wheel.rotation.z = -time * 4; });
      truck.position.x = -.3 + Math.sin(time * .8) * .5;
      shield.rotation.y = time * .9;
      leds.forEach((led, index) => { (led.material as MeshBasicMaterial).color.setStyle(Math.sin(time * 2 + index * 1.7) > -.3 ? '#5fd0ff' : '#1d4f86'); });
      playButton.scale.setScalar(1 + Math.max(0, Math.sin(time * 1.8)) * .08);
      links.forEach(({ curve, dots }, index) => dots.forEach((dot, n) => {
        const at = (time * .16 + n / 3 + index * .1) % 1;
        dot.position.copy(curve.getPointAt(at));
        dot.scale.setScalar(popIn(time, 1.2) * Math.sin(at * Math.PI) + .001);
      }));
      kit.follow(pointer, delta);
    },
    resize: kit.fit,
    setTheme(dark) {
      m.grass.color = new Color(dark ? '#1b4a3b' : '#c3d1b3');
      m.rock.color = new Color(dark ? '#4a3f33' : '#8a7a63');
      linkMaterial.color = new Color(dark ? '#c5eb62' : '#0c5040');
      kit.sky.intensity = dark ? 1.25 : 1.7;
    },
    poke(time) { poked = time; },
  };
};
