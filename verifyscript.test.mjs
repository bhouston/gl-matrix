import assert from "node:assert/strict";
import test from "node:test";

for (const dimension of [2, 3, 4]) {
  const { scale } = await import(`./src/vec${dimension}.js`);

  test(`vec${dimension}.scale returns and fills the destination, including in place`, () => {
    for (const shared of [false, true]) {
      const input = [0, -3, NaN, Infinity].slice(0, dimension);
      const expected = input.map((value) => value * -2);
      const out = shared ? input : Array(dimension).fill(1);
      assert.equal(scale(out, input, -2), out);
      assert.deepEqual(out, expected);
    }
  });
}
