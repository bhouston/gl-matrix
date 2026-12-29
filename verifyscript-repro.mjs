import assert from "node:assert/strict";

for (const dimension of [2, 3, 4]) {
  const {lerp} = await import(`./src/vec${dimension}.js`);
  const start = new Float32Array(dimension).fill(2 ** 55);
  const end = new Float32Array(dimension).fill(1);
  const out = new Float32Array(dimension);
  lerp(out, start, end, 1);
  assert.deepEqual(out, new Float32Array(dimension));
  console.log(`vec${dimension}.lerp gives zeros at t = 1 instead of ones.`);
}
