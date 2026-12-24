import { CapsuleGeometry, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, Shape, SphereGeometry, Vector3 } from 'three';
import { clamp01, createKit, makeTick, makeTruck, popIn, roundedRect, slab, smooth, squash, strip, wobble } from './kit';
import type { SceneBuilder } from './types';

/** SuleZeen Logistics: maize is loaded at the farm, driven along the road and handed over at the warehouse. */

const LOOP = 15;

export const build: SceneBuilder = () => {
  const kit = createKit({
    focus: new Vector3(0, .8, 0), azimuth: .3, height: .62, narrowAzimuth: .62,
    corners: [-1, 1].flatMap(x => [-1, 1].flatMap(z => [new Vector3(x * 9.6, -.6, z * 4.2), new Vector3(x * 8.6, 3.4, z * 1.5)])),
  });
  const { scene, mat, add, box } = kit;
  const m = {
    ground: mat('#dccb92'), edge: mat('#b9935a'), road: mat('#3a2a1a'), dash: mat('#f2b84b'), white: mat('#fffaf0'), brown: mat('#7f450a'),
    maize: mat('#f2b84b'), stalk: mat('#5f8f36'), leaf: mat('#2f7d5b'), tyre: mat('#1f1a15'), glass: mat('#bfe0ff', { roughness: .3 }),
    cream: mat('#f4ead6'), cloud: mat('#ffffff', { roughness: 1 }), pin: mat('#e0523a'), tick: mat('#2f7d5b'),
  };

  // The island, with a darker skirt so it reads as a block of land.
  const land = new Group();
  add(land, slab(roundedRect(new Shape(), 19.2, 8.4, 2), .45), m.edge, 0, -.6, 0);
  add(land, slab(roundedRect(new Shape(), 19.2, 8.4, 2), .12), m.ground, 0, -.12, 0);
  scene.add(land);

  // A winding road from the farm gate to the warehouse door.
  const route = new CatmullRomCurve3([
    new Vector3(-6.2, .02, 1.7), new Vector3(-3.6, .02, 2.5), new Vector3(-1.2, .02, .6), new Vector3(1.4, .02, -1.6), new Vector3(3.9, .02, -1.5), new Vector3(5.9, .02, -.2),
  ]);
  const pieces = 70;
  for (let i = 0; i < pieces; i++) {
    const at = (i + .5) / pieces;
    const way = route.getTangentAt(at);
    const angle = Math.atan2(-way.z, way.x);
    const piece = add(land, box(route.getLength() / pieces + .06, .06, 1.15, .02), m.road, 0, 0, 0, false);
    piece.position.copy(route.getPointAt(at));
    piece.rotation.y = angle;
    if (i % 3 === 1) {
      const dash = add(land, strip(.32, .08), m.dash, 0, 0, 0, false);
      dash.position.copy(route.getPointAt(at)).setY(.04);
      dash.rotation.y = angle;
    }
  }

  // The farm: a silo, a small barn and a field of maize that sways.
  const farm = new Group();
  farm.position.set(-7, 0, -.6);
  add(farm, new CylinderGeometry(.6, .6, 2.3, 28), m.cream, -1.2, 1.15, -1.9);
  add(farm, new SphereGeometry(.6, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), m.brown, -1.2, 2.3, -1.9);
  add(farm, box(1.6, 1.1, 1.3), m.brown, .55, .55, -2.2);
  const gable = new Shape();
  gable.moveTo(-.75, 0); gable.lineTo(.75, 0); gable.lineTo(0, .6); gable.closePath();
  const roof = new ExtrudeGeometry(gable, { depth: 1.4, bevelEnabled: false });
  roof.translate(0, 0, -.7);
  add(farm, roof, m.white, .55, 1.1, -2.2);
  const stalks: Group[] = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) {
    const stalk = new Group();
    add(stalk, new CylinderGeometry(.04, .05, 1, 8), m.stalk, 0, .5, 0);
    add(stalk, new ConeGeometry(.2, .5, 8), m.leaf, 0, .95, 0);
    add(stalk, new CapsuleGeometry(.07, .16, 4, 8), m.maize, .08, .7, 0).rotation.z = -.4;
    stalk.position.set(-1.9 + col * .42 + (row % 2) * .2, 0, -.2 + row * .45);
    farm.add(stalk);
    stalks.push(stalk);
  }

  // The warehouse, with its door facing the road.
  const store = new Group();
  store.position.set(7.7, 0, -.4);
  add(store, box(2.6, 1.7, 2.6), m.white, 0, .85, 0);
  const roofShape = new Shape();
  roofShape.moveTo(-1.45, 0); roofShape.lineTo(1.45, 0); roofShape.lineTo(0, .9); roofShape.closePath();
  const storeRoof = new ExtrudeGeometry(roofShape, { depth: 2.9, bevelEnabled: false });
  storeRoof.translate(0, 0, -1.45);
  add(store, storeRoof, m.brown, 0, 1.7, 0).rotation.y = Math.PI / 2;
  add(store, box(.1, 1.05, 1.1, .03), m.maize, -1.31, .55, 0);
  const tick = makeTick(kit, m.tick, m.white, .5);
  tick.position.set(0, 3.4, 0);
  store.add(tick);

  // The truck, its load of cobs and the map pin that follows it.
  const { truck, body, bed, wheels } = makeTruck(kit, { body: m.white, trim: m.maize, cab: m.maize, tyre: m.tyre, glass: m.glass });
  const cobs = [-.42, 0, .42].map(x => {
    const cob = add(bed, new CapsuleGeometry(.13, .34, 4, 10), m.maize, x, .14, 0);
    cob.rotation.x = Math.PI / 2;
    return cob;
  });
  const pin = new Group();
  add(pin, new SphereGeometry(.3, 20, 14), m.pin, 0, .42, 0);
  const point = new ConeGeometry(.21, .45, 20);
  point.rotateX(Math.PI);
  add(pin, point, m.pin, 0, .1, 0);
  add(pin, new SphereGeometry(.12, 14, 10), m.white, 0, .46, .22, false);
  scene.add(farm, store, truck, pin);

  // Two lazy clouds.
  const clouds = [[-3, 4.2, -2.6], [4.5, 4.6, -3]].map(([x, y, z]) => {
    const cloud = new Group();
    for (const [dx, dy, r] of [[0, 0, .55], [.55, -.08, .42], [-.5, -.1, .4], [.15, .3, .38]]) add(cloud, new SphereGeometry(r, 16, 12), m.cloud, dx, dy, 0);
    cloud.position.set(x, y, z);
    scene.add(cloud);
    return cloud;
  });

  let poked = -10;
  return {
    scene, camera: kit.camera, anchors: [], stillAt: 6.2,
    update(time, delta, pointer) {
      land.scale.setScalar(popIn(time, 0, .6));
      farm.scale.setScalar(popIn(time, .2));
      store.scale.setScalar(popIn(time, .35));
      stalks.forEach((stalk, index) => { stalk.rotation.z = Math.sin(time * 2.2 + index * .7) * .09 + wobble(time - poked - index * .02) * .4; });
      clouds.forEach((cloud, index) => { cloud.position.x += delta * .25; if (cloud.position.x > 9) cloud.position.x = -9; cloud.position.y = 4.3 + index * .3 + Math.sin(time + index) * .1; });

      // One delivery a loop: load, drive, hand over, vanish and start again.
      const c = time % LOOP;
      const progress = smooth(clamp01((c - 2.2) / 7.4));
      const shown = c < 13.4 ? popIn(c, .1, .6) : Math.max(.001, 1 - (c - 13.4) / .35);
      truck.scale.setScalar(time < 1 ? Math.min(shown, popIn(time, .5)) : shown);
      truck.position.copy(route.getPointAt(progress));
      const way = route.getTangentAt(progress);
      truck.rotation.y = Math.atan2(-way.z, way.x);
      const moving = c > 2.2 && c < 9.6;
      wheels.forEach(wheel => { if (moving) wheel.rotation.z -= delta * 9; });
      // A little bounce on the road, a squash as it brakes, and a hop when poked.
      const hop = Math.max(0, Math.sin(clamp01((time - poked) / .6) * Math.PI)) * .9;
      body.position.y = (moving ? Math.abs(Math.sin(c * 9)) * .04 : 0) + hop;
      squash(body, (c > 9.5 && c < 10.3 ? Math.sin((c - 9.5) / .8 * Math.PI) * -.12 : 0) + wobble(time - poked - .6) * .15);
      cobs.forEach((cob, index) => {
        const drop = clamp01((c - (.6 + index * .45)) / .45);
        const gone = clamp01((c - (10.1 + index * .2)) / .3);
        cob.position.y = .14 + (1 - drop) ** 2 * 2.4 + (c > 9.7 && gone === 0 ? Math.abs(Math.sin(c * 12 + index)) * .2 : 0);
        cob.scale.setScalar(drop <= 0 || gone >= 1 ? .001 : 1 - gone * .999);
      });
      // The tick appears when the last cob is handed over.
      tick.scale.setScalar(c > 13.2 ? Math.max(.001, 1 - (c - 13.2) / .3) : popIn(c, 10.8, .6));
      tick.rotation.y = Math.sin(time * 1.4) * .5;
      tick.position.y = 3.4 + Math.sin(time * 2) * .08;

      pin.position.copy(truck.position).setY(2 + Math.abs(Math.sin(time * 2.6)) * .3);
      pin.rotation.y = time * 1.5 + clamp01((time - poked) / 1) * Math.PI * 4;
      pin.scale.setScalar(truck.scale.x);
      kit.follow(pointer, delta);
    },
    resize: kit.fit,
    setTheme(dark) {
      m.ground.color = new Color(dark ? '#5c4a2b' : '#dccb92');
      m.edge.color = new Color(dark ? '#3b2d18' : '#b9935a');
      m.road.color = new Color(dark ? '#1e150c' : '#3a2a1a');
      m.cloud.color = new Color(dark ? '#d8d2c4' : '#ffffff');
      kit.sky.intensity = dark ? 1.2 : 1.7;
    },
    poke(time) { poked = time; },
  };
};
