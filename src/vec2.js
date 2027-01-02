import * as glMatrix from "./common.js";

/**
 * 2 Dimensional Vector
 * @module vec2
 */

/**
 * Creates a new, empty vec2
 *
 * @returns {vec2} a new 2D vector
 */
export function create() {
  let out = new glMatrix.ARRAY_TYPE(2);
  if (glMatrix.ARRAY_TYPE != Float32Array) {
    out[0] = 0;
    out[1] = 0;
  }
  return out;
}

/**
 * Creates a new vec2 initialized with values from an existing vector
 *
 * @param {ReadonlyVec2} a vector to clone
 * @returns {vec2} a new 2D vector
 */
export function clone(a) {
  let out = new glMatrix.ARRAY_TYPE(2);
  out[0] = a[0];
  out[1] = a[1];
  return out;
}

/**
 * Creates a new vec2 initialized with the given values
 *
 * @param {Number} x X component
 * @param {Number} y Y component
 * @returns {vec2} a new 2D vector
 */
export function fromValues(x, y) {
  let out = new glMatrix.ARRAY_TYPE(2);
  out[0] = x;
  out[1] = y;
  return out;
}

/**
 * Copy the values from one vec2 to another
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the source vector
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @ensures Object.is(out[0], old(a[0]))
 * @ensures Object.is(out[1], old(a[1]))
 * @ensures result === out
 */
export function copy(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  return out;
}

/**
 * Set the components of a vec2 to the given values
 *
 * @param {vec2} out the receiving vector
 * @param {Number} x X component
 * @param {Number} y Y component
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {number} x
 * @param {number} y
 * @returns {number[]}
 * @requires out.length === 2
 * @ensures Object.is(out[0], x)
 * @ensures Object.is(out[1], y)
 * @ensures result === out
 */
export function set(out, x, y) {
  out[0] = x;
  out[1] = y;
  return out;
}

/**
 * Adds two vec2's
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(out[0], old(a[0]) + old(b[0]))
 * @ensures Object.is(out[1], old(a[1]) + old(b[1]))
 * @ensures result === out
 */
export function add(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  return out;
}

/**
 * Subtracts vector b from vector a
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(out[0], old(a[0]) - old(b[0]))
 * @ensures Object.is(out[1], old(a[1]) - old(b[1]))
 * @ensures result === out
 */
export function subtract(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  return out;
}

/**
 * Multiplies two vec2's
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(out[0], old(a[0]) * old(b[0]))
 * @ensures Object.is(out[1], old(a[1]) * old(b[1]))
 * @ensures result === out
 */
export function multiply(out, a, b) {
  out[0] = a[0] * b[0];
  out[1] = a[1] * b[1];
  return out;
}

/**
 * Divides two vec2's
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(out[0], old(a[0]) / old(b[0]))
 * @ensures Object.is(out[1], old(a[1]) / old(b[1]))
 * @ensures result === out
 */
export function divide(out, a, b) {
  out[0] = a[0] / b[0];
  out[1] = a[1] / b[1];
  return out;
}

/**
 * Math.ceil the components of a vec2
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a vector to ceil
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @ensures Object.is(out[0], Math.ceil(old(a[0])))
 * @ensures Object.is(out[1], Math.ceil(old(a[1])))
 * @ensures result === out
 */
export function ceil(out, a) {
  out[0] = Math.ceil(a[0]);
  out[1] = Math.ceil(a[1]);
  return out;
}

/**
 * Math.floor the components of a vec2
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a vector to floor
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @ensures Object.is(out[0], Math.floor(old(a[0])))
 * @ensures Object.is(out[1], Math.floor(old(a[1])))
 * @ensures result === out
 */
export function floor(out, a) {
  out[0] = Math.floor(a[0]);
  out[1] = Math.floor(a[1]);
  return out;
}

/**
 * Returns the minimum of two vec2's
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(out[0], Math.min(old(a[0]), old(b[0])))
 * @ensures Object.is(out[1], Math.min(old(a[1]), old(b[1])))
 * @ensures result === out
 */
export function min(out, a, b) {
  out[0] = Math.min(a[0], b[0]);
  out[1] = Math.min(a[1], b[1]);
  return out;
}

/**
 * Returns the maximum of two vec2's
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(out[0], Math.max(old(a[0]), old(b[0])))
 * @ensures Object.is(out[1], Math.max(old(a[1]), old(b[1])))
 * @ensures result === out
 */
export function max(out, a, b) {
  out[0] = Math.max(a[0], b[0]);
  out[1] = Math.max(a[1], b[1]);
  return out;
}

/**
 * symmetric round the components of a vec2
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a vector to round
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @ensures result === out
 * @ensures implies(Number.isInteger(old(a[0])) && Math.abs(old(a[0])) <= 1000, out[0] === old(a[0]))
 * @ensures implies(Number.isInteger(old(a[1])) && Math.abs(old(a[1])) <= 1000, out[1] === old(a[1]))
 */
export function round(out, a) {
  out[0] = glMatrix.round(a[0]);
  out[1] = glMatrix.round(a[1]);
  return out;
}

/**
 * Scales a vec2 by a scalar number
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the vector to scale
 * @param {Number} b amount to scale the vector by
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {number} b
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @ensures Object.is(out[0], old(a[0]) * b)
 * @ensures Object.is(out[1], old(a[1]) * b)
 * @ensures result === out
 */
export function scale(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  return out;
}

/**
 * Adds two vec2's after scaling the second operand by a scalar value
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @param {Number} scale the amount to scale b by before adding
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @param {number} scale
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(out[0], old(a[0]) + old(b[0]) * scale)
 * @ensures Object.is(out[1], old(a[1]) + old(b[1]) * scale)
 * @ensures result === out
 */
export function scaleAndAdd(out, a, b, scale) {
  out[0] = a[0] + b[0] * scale;
  out[1] = a[1] + b[1] * scale;
  return out;
}

/**
 * Calculates the euclidian distance between two vec2's
 *
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {Number} distance between a and b
 */
/**
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number}
 * @requires a.length === 2
 * @requires b.length === 2
 * @requires Number.isFinite(a[0]) && Number.isFinite(a[1])
 * @requires Number.isFinite(b[0]) && Number.isFinite(b[1])
 * @ensures result >= 0
 * @ensures implies(a[0] === b[0] && a[1] === b[1], result === 0)
 */
export function distance(a, b) {
  var x = b[0] - a[0],
    y = b[1] - a[1];
  return Math.sqrt(x * x + y * y);
}

/**
 * Calculates the squared euclidian distance between two vec2's
 *
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {Number} squared distance between a and b
 */
/**
 * @param {readonly int[]} a
 * @param {readonly int[]} b
 * @returns {int}
 * @requires a.length === 2
 * @requires b.length === 2
 * @requires -1000 <= a[0] && a[0] <= 1000
 * @requires -1000 <= a[1] && a[1] <= 1000
 * @requires -1000 <= b[0] && b[0] <= 1000
 * @requires -1000 <= b[1] && b[1] <= 1000
 * @ensures result >= 0
 * @ensures implies(a[0] === b[0] && a[1] === b[1], result === 0)
 */
export function squaredDistance(a, b) {
  var x = b[0] - a[0],
    y = b[1] - a[1];
  return x * x + y * y;
}

/**
 * Calculates the length of a vec2
 *
 * @param {ReadonlyVec2} a vector to calculate length of
 * @returns {Number} length of a
 */
/**
 * @param {readonly int[]} a
 * @returns {number}
 * @requires a.length === 2
 * @requires -1000 <= a[0] && a[0] <= 1000
 * @requires -1000 <= a[1] && a[1] <= 1000
 * @ensures result >= 0
 * @ensures implies(a[0] === 0 && a[1] === 0, result === 0)
 */
export function length(a) {
  var x = a[0],
    y = a[1];
  return Math.sqrt(x * x + y * y);
}

/**
 * Calculates the squared length of a vec2
 *
 * @param {ReadonlyVec2} a vector to calculate squared length of
 * @returns {Number} squared length of a
 */
/**
 * VerifyScript contract.
 * @param {readonly number[]} a
 * @returns {number}
 * @requires a.length === 2
 * @requires !Number.isNaN(a[0])
 * @requires !Number.isNaN(a[1])
 * @ensures result >= 0
 * @ensures !(a[0] === 0 && a[1] === 0) || result === 0
 */
export function squaredLength(a) {
  var x = a[0],
    y = a[1];
  return x * x + y * y;
}

/**
 * Negates the components of a vec2
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a vector to negate
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @ensures Object.is(out[0], -old(a[0]))
 * @ensures Object.is(out[1], -old(a[1]))
 * @ensures result === out
 */
export function negate(out, a) {
  out[0] = -a[0];
  out[1] = -a[1];
  return out;
}

/**
 * Returns the inverse of the components of a vec2
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a vector to invert
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @ensures Object.is(out[0], 1 / old(a[0]))
 * @ensures Object.is(out[1], 1 / old(a[1]))
 * @ensures result === out
 */
export function inverse(out, a) {
  out[0] = 1.0 / a[0];
  out[1] = 1.0 / a[1];
  return out;
}

/**
 * Normalize a vec2
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a vector to normalize
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @ensures result === out
 * @ensures implies(old(a[0]) === 0 && old(a[1]) === 0, out[0] === 0 && out[1] === 0)
 */
export function normalize(out, a) {
  var x = a[0],
    y = a[1];
  var len = x * x + y * y;
  if (len > 0) {
    //TODO: evaluate use of glm_invsqrt here?
    len = 1 / Math.sqrt(len);
  }
  out[0] = a[0] * len;
  out[1] = a[1] * len;
  return out;
}

/**
 * Calculates the dot product of two vec2's
 *
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {Number} dot product of a and b
 */
/**
 * VerifyScript contract.
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number}
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(result, b[0] * a[0] + b[1] * a[1])
 */
export function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1];
}

/**
 * Computes the cross product of two vec2's
 * Note that the cross product must by definition produce a 3D vector
 *
 * @param {vec3} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @returns {vec3} out
 */
export function cross(out, a, b) {
  var z = a[0] * b[1] - a[1] * b[0];
  out[0] = out[1] = 0;
  out[2] = z;
  return out;
}

/**
 * Performs a linear interpolation between two vec2's
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the first operand
 * @param {ReadonlyVec2} b the second operand
 * @param {Number} t interpolation amount, in the range [0-1], between the two inputs
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @param {number} t
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures Object.is(out[0], old(a[0]) + t * (old(b[0]) - old(a[0])))
 * @ensures Object.is(out[1], old(a[1]) + t * (old(b[1]) - old(a[1])))
 * @ensures result === out
 */
export function lerp(out, a, b, t) {
  var ax = a[0],
    ay = a[1];
  out[0] = ax + t * (b[0] - ax);
  out[1] = ay + t * (b[1] - ay);
  return out;
}

/**
 * Generates a random vector with the given scale
 *
 * @param {vec2} out the receiving vector
 * @param {Number} [scale] Length of the resulting vector. If omitted, a unit vector will be returned
 * @returns {vec2} out
 */
export function random(out, scale) {
  scale = scale === undefined ? 1.0 : scale;
  var r = glMatrix.RANDOM() * 2.0 * Math.PI;
  out[0] = Math.cos(r) * scale;
  out[1] = Math.sin(r) * scale;
  return out;
}

/**
 * Transforms the vec2 with a mat2
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the vector to transform
 * @param {ReadonlyMat2} m matrix to transform with
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} m
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires m.length === 4
 * @ensures Object.is(out[0], old(m[0]) * old(a[0]) + old(m[2]) * old(a[1]))
 * @ensures Object.is(out[1], old(m[1]) * old(a[0]) + old(m[3]) * old(a[1]))
 * @ensures result === out
 */
export function transformMat2(out, a, m) {
  var x = a[0],
    y = a[1];
  out[0] = m[0] * x + m[2] * y;
  out[1] = m[1] * x + m[3] * y;
  return out;
}

/**
 * Transforms the vec2 with a mat2d
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the vector to transform
 * @param {ReadonlyMat2d} m matrix to transform with
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} m
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires m.length === 6
 * @ensures Object.is(out[0], old(m[0]) * old(a[0]) + old(m[2]) * old(a[1]) + old(m[4]))
 * @ensures Object.is(out[1], old(m[1]) * old(a[0]) + old(m[3]) * old(a[1]) + old(m[5]))
 * @ensures result === out
 */
export function transformMat2d(out, a, m) {
  var x = a[0],
    y = a[1];
  out[0] = m[0] * x + m[2] * y + m[4];
  out[1] = m[1] * x + m[3] * y + m[5];
  return out;
}

/**
 * Transforms the vec2 with a mat3
 * 3rd vector component is implicitly '1'
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the vector to transform
 * @param {ReadonlyMat3} m matrix to transform with
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} m
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires m.length === 9
 * @ensures Object.is(out[0], old(m[0]) * old(a[0]) + old(m[3]) * old(a[1]) + old(m[6]))
 * @ensures Object.is(out[1], old(m[1]) * old(a[0]) + old(m[4]) * old(a[1]) + old(m[7]))
 * @ensures result === out
 */
export function transformMat3(out, a, m) {
  var x = a[0],
    y = a[1];
  out[0] = m[0] * x + m[3] * y + m[6];
  out[1] = m[1] * x + m[4] * y + m[7];
  return out;
}

/**
 * Transforms the vec2 with a mat4
 * 3rd vector component is implicitly '0'
 * 4th vector component is implicitly '1'
 *
 * @param {vec2} out the receiving vector
 * @param {ReadonlyVec2} a the vector to transform
 * @param {ReadonlyMat4} m matrix to transform with
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} m
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires m.length === 16
 * @ensures Object.is(out[0], old(m[0]) * old(a[0]) + old(m[4]) * old(a[1]) + old(m[12]))
 * @ensures Object.is(out[1], old(m[1]) * old(a[0]) + old(m[5]) * old(a[1]) + old(m[13]))
 * @ensures result === out
 */
export function transformMat4(out, a, m) {
  let x = a[0];
  let y = a[1];
  out[0] = m[0] * x + m[4] * y + m[12];
  out[1] = m[1] * x + m[5] * y + m[13];
  return out;
}

/**
 * Rotate a 2D vector
 * @param {vec2} out The receiving vec2
 * @param {ReadonlyVec2} a The vec2 point to rotate
 * @param {ReadonlyVec2} b The origin of the rotation
 * @param {Number} rad The angle of rotation in radians
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @param {number} rad
 * @returns {number[]}
 * @requires out.length === 2
 * @requires a.length === 2
 * @requires b.length === 2
 * @requires Number.isFinite(rad)
 * @requires Math.abs(a[0]) <= 1000000 && Math.abs(a[1]) <= 1000000
 * @requires b[0] === 0 && b[1] === 0
 * @ensures result === out
 * @ensures implies(rad === 0, out[0] === old(a[0]))
 * @ensures implies(rad === 0, out[1] === old(a[1]))
 */
export function rotate(out, a, b, rad) {
  //Translate point to the origin
  let p0 = a[0] - b[0],
    p1 = a[1] - b[1],
    sinC = Math.sin(rad),
    cosC = Math.cos(rad);

  //perform rotation and translate to correct position
  out[0] = p0 * cosC - p1 * sinC + b[0];
  out[1] = p0 * sinC + p1 * cosC + b[1];

  return out;
}

/**
 * Get the smallest angle between two 2D vectors
 * @param {ReadonlyVec2} a The first operand
 * @param {ReadonlyVec2} b The second operand
 * @returns {Number} The angle in radians
 */
/**
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number}
 * @requires a.length === 2
 * @requires b.length === 2
 * @requires Math.abs(a[0]) <= 1000000 && Math.abs(a[1]) <= 1000000
 * @requires Math.abs(b[0]) <= 1000000 && Math.abs(b[1]) <= 1000000
 * @ensures 0 <= result && result <= 4
 */
export function angle(a, b) {
  let ax = a[0], ay = a[1],
    bx = b[0], by = b[1];
  return Math.abs(Math.atan2(ay * bx - ax * by, ax * bx + ay * by));
}

/**
 * Get the signed angle in the interval [-pi,pi] between two 2D vectors (positive if `a` is to the right of `b`)
 * 
 * @param {ReadonlyVec2} a The first vector
 * @param {ReadonlyVec2} b The second vector
 * @returns {number} The signed angle in radians
 */
/**
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {number}
 * @requires a.length === 2
 * @requires b.length === 2
 * @requires Math.abs(a[0]) <= 1000000 && Math.abs(a[1]) <= 1000000
 * @requires Math.abs(b[0]) <= 1000000 && Math.abs(b[1]) <= 1000000
 * @ensures -4 <= result && result <= 4
 */
export function signedAngle(a, b) {
  let ax = a[0], ay = a[1],
    bx = b[0], by = b[1];
  return Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
}


/**
 * Set the components of a vec2 to zero
 *
 * @param {vec2} out the receiving vector
 * @returns {vec2} out
 */
/**
 * @param {number[]} out
 * @returns {number[]}
 * @requires out.length === 2
 * @ensures Object.is(out[0], 0)
 * @ensures Object.is(out[1], 0)
 * @ensures result === out
 */
export function zero(out) {
  out[0] = 0.0;
  out[1] = 0.0;
  return out;
}

/**
 * Returns a string representation of a vector
 *
 * @param {ReadonlyVec2} a vector to represent as a string
 * @returns {String} string representation of the vector
 */
/**
 * @param {readonly int[]} a
 * @returns {string}
 * @requires a.length === 2
 * @ensures result.startsWith("vec2(") && result.endsWith(")")
 */
export function str(a) {
  return "vec2(" + a[0] + ", " + a[1] + ")";
}

/**
 * Returns whether or not the vectors exactly have the same elements in the same position (when compared with ===)
 *
 * @param {ReadonlyVec2} a The first vector.
 * @param {ReadonlyVec2} b The second vector.
 * @returns {Boolean} True if the vectors are equal, false otherwise.
 */
/**
 * VerifyScript contract.
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {boolean}
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures result === (a[0] === b[0] && a[1] === b[1])
 */
export function exactEquals(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}

/**
 * Returns whether or not the vectors have approximately the same elements in the same position.
 *
 * @param {ReadonlyVec2} a The first vector.
 * @param {ReadonlyVec2} b The second vector.
 * @returns {Boolean} True if the vectors are equal, false otherwise.
 */
/**
 * @param {readonly number[]} a
 * @param {readonly number[]} b
 * @returns {boolean}
 * @requires a.length === 2
 * @requires b.length === 2
 * @ensures implies(a[0] === b[0] && a[1] === b[1], result)
 */
export function equals(a, b) {
  let a0 = a[0],
    a1 = a[1];
  let b0 = b[0],
    b1 = b[1];
  return (
    (a0 === b0 ||
      Math.abs(a0 - b0) <=
        glMatrix.EPSILON *
          Math.min(Number.MAX_VALUE, Math.max(1.0, Math.abs(a0), Math.abs(b0)))) &&
    (a1 === b1 ||
      Math.abs(a1 - b1) <=
        glMatrix.EPSILON *
          Math.min(Number.MAX_VALUE, Math.max(1.0, Math.abs(a1), Math.abs(b1))))
  );
}

/**
 * Alias for {@link vec2.length}
 * @function
 */
export const len = length;

/**
 * Alias for {@link vec2.subtract}
 * @function
 */
export const sub = subtract;

/**
 * Alias for {@link vec2.multiply}
 * @function
 */
export const mul = multiply;

/**
 * Alias for {@link vec2.divide}
 * @function
 */
export const div = divide;

/**
 * Alias for {@link vec2.distance}
 * @function
 */
export const dist = distance;

/**
 * Alias for {@link vec2.squaredDistance}
 * @function
 */
export const sqrDist = squaredDistance;

/**
 * Alias for {@link vec2.squaredLength}
 * @function
 */
export const sqrLen = squaredLength;

/**
 * Perform some operation over an array of vec2s.
 *
 * @param {Array} a the array of vectors to iterate over
 * @param {Number} stride Number of elements between the start of each vec2. If 0 assumes tightly packed
 * @param {Number} offset Number of elements to skip at the beginning of the array
 * @param {Number} count Number of vec2s to iterate over. If 0 iterates over entire array
 * @param {Function} fn Function to call for each vector in the array
 * @param {Object} [arg] additional argument to pass to fn
 * @returns {Array} a
 * @function
 */
export const forEach = (function() {
  let vec = create();

  return function(a, stride, offset, count, fn, arg) {
    let i, l;
    if (!stride) {
      stride = 2;
    }

    if (!offset) {
      offset = 0;
    }

    if (count) {
      l = Math.min(count * stride + offset, a.length);
    } else {
      l = a.length;
    }

    for (i = offset; i < l; i += stride) {
      vec[0] = a[i];
      vec[1] = a[i + 1];
      fn(vec, vec, arg);
      a[i] = vec[0];
      a[i + 1] = vec[1];
    }

    return a;
  };
})();
