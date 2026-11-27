/** Unit vector for an angle in degrees, 0° = right, 90° = up (uv space, y up). */
export function degreesToVector(degrees: number, length = 1): [number, number] {
  const radians = (degrees * Math.PI) / 180;
  return [Math.cos(radians) * length, Math.sin(radians) * length];
}
