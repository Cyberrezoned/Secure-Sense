import { Shape } from 'three';

export function shieldShape(size: number) {
  const s = new Shape();
  s.moveTo(0, size);
  s.quadraticCurveTo(size * .45, size * .74, size * .86, size * .7);
  s.lineTo(size * .86, size * .05);
  s.quadraticCurveTo(size * .82, -size * .7, 0, -size * 1.08);
  s.quadraticCurveTo(-size * .82, -size * .7, -size * .86, size * .05);
  s.lineTo(-size * .86, size * .7);
  s.quadraticCurveTo(-size * .45, size * .74, 0, size);
  return s;
}
