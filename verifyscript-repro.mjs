import assert from "node:assert/strict";

for (const dimension of [2, 3, 4]) {
  const { lerp } = await import(`./src/vec${dimension}.js`);
  const start = new Float32Array(dimension).fill(2 ** 55);
  const end = new Float32Array(dimension).fill(1);
  const out = new Float32Array(dimension);
  lerp(out, start, end, 1);
  assert.deepEqual(out, new Float32Array(dimension));
  console.log(`vec${dimension}.lerp gives zeros at t = 1 instead of ones.`);
}

for (const [name, size, offset] of [
  ["mat2", 4, -1],
  ["mat2d", 6, 4],
  ["mat3", 9, 6],
  ["mat4", 16, 12],
]) {
  const matrix = await import(`./src/${name}.js`);
  const dimension = name === "mat4" ? 3 : 2;
  const out = new Float32Array(size);
  const v = out.subarray(0, dimension);
  v.set([2, 3, 4].slice(0, dimension));
  matrix.fromScaling(out, v);
  assert.equal(out[name === "mat4" ? 5 : name === "mat3" ? 4 : 3], 0);
  console.log(name + ".fromScaling loses the second scale factor when buffers overlap.");
  if (offset !== -1) {
    v.set([2, 3, 4].slice(0, dimension));
    matrix.fromTranslation(out, v);
    assert.equal(out[offset], 1);
    console.log(name + ".fromTranslation overwrites the translation before reading it.");
  }
}
const mat3 = await import("./src/mat3.js");
const out = new Float32Array(9);
const affine = out.subarray(0, 6);
affine.set([1, 2, 3, 4, 5, 6]);
mat3.fromMat2d(out, affine);
assert.equal(out[3], 0);
console.log("mat3.fromMat2d loses the third coefficient when buffers overlap.");
