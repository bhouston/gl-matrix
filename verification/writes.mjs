import { readFileSync, writeFileSync } from "node:fs";

// Check the writes on ordinary dense JavaScript arrays. VerifyScript needs
// TypeScript signatures for mutable parameters and a scalar or void return.
// Keep every statement before the final "return out;" byte-for-byte.
const sizes = {
  vec2: 2,
  vec3: 3,
  vec4: 4,
  mat2: 4,
  mat2d: 6,
  mat3: 9,
  mat4: 16,
  quat: 4,
  quat2: 8,
};
const checks = [];
const component = {
  copy: (a) => a,
  negate: (a) => "-" + a,
  inverse: (a) => "1 / " + a,
  add: (a, b) => a + " + " + b,
  subtract: (a, b) => a + " - " + b,
  multiply: (a, b) => a + " * " + b,
  divide: (a, b) => a + " / " + b,
  ceil: (a) => "Math.ceil(" + a + ")",
  floor: (a) => "Math.floor(" + a + ")",
  max: (a, b) => "Math.max(" + a + ", " + b + ")",
  min: (a, b) => "Math.min(" + a + ", " + b + ")",
  scale: (a) => a + " * b",
  multiplyScalar: (a) => a + " * b",
  scaleAndAdd: (a, b) => a + " + " + b + " * scale",
  multiplyScalarAndAdd: (a, b) => a + " + " + b + " * scale",
  lerp: (a, b) => a + " + t * (" + b + " - " + a + ")",
};
for (const [module, n] of Object.entries(sizes)) {
  const source = readFileSync("src/" + module + ".js", "utf8");
  for (const match of source.matchAll(/export function (\w+)\(([^)]*)\) \{([\s\S]*?)\n\}/g)) {
    const [, name, params, body] = match;
    const args = params.split(",").map((a) => a.trim());
    if (
      args[0] !== "out" ||
      !body.endsWith("return out;") ||
      body.includes("glMatrix.") ||
      /return\b/.test(body.slice(0, -"return out;".length))
    )
      continue;
    const statements = body.slice(0, -"return out;".length);
    // Skip the solver-heavy targetTo, the compound assignment in vec2.cross,
    // the field-of-view record and the dual-quaternion call to an external dot.
    if (
      name === "targetTo" ||
      (module === "vec2" && name === "cross") ||
      name === "perspectiveFromFieldOfView" ||
      (module === "quat2" && name === "lerp")
    )
      continue;
    const vector = module.startsWith("vec");
    const goals = [];
    const req = [];
    if (args.includes("rad")) req.push("Number.isFinite(rad)");
    const types = args.map((a) => {
      if (a === "out") {
        req.push("out.length === " + (name === "getDual" ? 4 : name === "getTranslation" ? 3 : n));
        return "out: number[]";
      }
      const idx = [...statements.matchAll(new RegExp("\\b" + a + "\\[(\\d+)\\]", "g"))].map(
        (m) => +m[1],
      );
      if (idx.length) {
        req.push(
          a +
            ".length === " +
            (a === "m" && name.startsWith("transformMat")
              ? sizes[name.slice("transform".length).toLowerCase()]
              : name === "getTranslation"
                ? 16
                : Math.max(...idx) + 1),
        );
        return a + ": readonly number[]";
      }
      return a + ": number";
    });
    for (let i = 0; i < n; i++) {
      const a = "old(a[" + i + "])",
        b = "old(b[" + i + "])";
      let expected;
      if (name === "zero") expected = "0";
      else if (name === "set") expected = args[i + 1];
      else if (name === "identity")
        expected = String(
          +(module.startsWith("quat")
            ? i === 3
            : i % { mat2: 3, mat2d: 3, mat3: 4, mat4: 5 }[module] === 0),
        );
      else if (name === "multiply" && /^mat[234]$/.test(module)) {
        const size = Math.sqrt(n),
          row = i % size,
          col = Math.floor(i / size);
        expected = Array.from(
          { length: size },
          (_, k) => "old(a[" + (row + k * size) + "]) * old(b[" + (col * size + k) + "])",
        ).join(" + ");
      } else if (name === "scale" && module.startsWith("mat")) {
        const stride = Number(module[3]),
          col = Math.floor(i / stride);
        expected =
          col < (module === "mat2" ? 2 : module === "mat2d" ? 2 : stride - 1)
            ? a + " * old(v[" + col + "])"
            : a;
      } else if (name === "multiply" && module === "mat2d") {
        const row = i % 2,
          col = i - row;
        expected =
          "old(a[" +
          row +
          "]) * old(b[" +
          col +
          "]) + old(a[" +
          (row + 2) +
          "]) * old(b[" +
          (col + 1) +
          "])" +
          (i >= 4 ? " + " + a : "");
      } else if (
        name.startsWith("transformMat") &&
        vector &&
        !(module === "vec3" && name === "transformMat4")
      ) {
        const matrix = name.slice("transform".length).toLowerCase();
        const stride = Number(matrix[3]);
        expected = Array.from(
          { length: n },
          (_, j) => "old(m[" + (i + j * stride) + "]) * old(a[" + j + "])",
        ).join(" + ");
        if (n === 2 && name !== "transformMat2")
          expected += " + old(m[" + (i + sizes[matrix] - stride) + "])";
      } else if (name === "adjoint" && module === "mat2")
        expected = ["old(a[3])", "-old(a[1])", "-old(a[2])", "old(a[0])"][i];
      else if (name === "cross" && module === "vec3") {
        const j = (i + 1) % 3,
          k = (i + 2) % 3;
        expected = "old(a[" + j + "]) * old(b[" + k + "]) - old(a[" + k + "]) * old(b[" + j + "])";
      } else if (name === "conjugate") expected = (i % 4 === 3 ? "" : "-") + a;
      else if (
        component[name] &&
        (vector || !["multiply", "scale", "invert", "inverse"].includes(name))
      )
        expected = component[name](a, b);
      else if (name === "transpose")
        expected =
          "old(a[" + ((i % Math.sqrt(n)) * Math.sqrt(n) + Math.floor(i / Math.sqrt(n))) + "])";
      else {
        // For the remaining transforms, check constant and copied slots only.
        // old() makes a copy obligation refer to the input before any store.
        const assignment = statements.match(new RegExp("out\\[" + i + "\\] = ([^;]+);"));
        if (assignment && /^-?[01](?:\.0)?$/.test(assignment[1])) expected = assignment[1];
        if (assignment && /^\w+\[\d+\]$/.test(assignment[1]))
          expected = "old(" + assignment[1] + ")";
      }
      if (expected !== undefined) goals.push("Object.is(out[" + i + "], " + expected + ")");
    }
    if (!goals.length) continue;
    checks.push(
      "/**\n" +
        req.map((r) => " * @requires " + r + "\n").join("") +
        goals.map((g) => " * @ensures " + g + "\n").join("") +
        " */\nexport function " +
        module +
        "_" +
        name +
        "(" +
        types.join(", ") +
        "): void {" +
        statements.trimEnd() +
        "\n}\n",
    );
  }
}
writeFileSync("verification/writes.ts", checks.join("\n"));
