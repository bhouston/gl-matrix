# VerifyScript study of glMatrix

With Node 26 and the project dependencies installed, run the checks from the repository root.

```sh
npm run verify
```

VerifyScript checks 240 annotated JavaScript functions in one invocation. Read each contract for the input restrictions.

- 183 of them write to an output array and return it. Their contracts check that every write is in bounds, that the function returns the array it received and, for most of them, the value of the written slots. An input of the same length may be the output array itself. For 11 of them the contract states only the returned array.
- Distance and length checks use bounded integer or binary coordinates. Formatting assumes safe integers. The larger determinant checks use diagonal matrices.
- The `equals` contracts for matrices and dual quaternions state that `NaN` equals nothing. The angle contracts give bounds for coordinates up to one million in 2D and up to one in 3D.

The contracts describe ordinary dense arrays of exact length. They exclude the rounding of `Float32Array` and views that share a buffer.

For 135 of these functions the contracts include 820 component checks alongside the return check. Each `old` expression reads the input before any stores. For example, the vector `scale` contracts require each output component to equal its original input component multiplied by the given scalar, including when both arguments refer to the same array. Run `node --test verifyscript.test.mjs` to exercise both cases on all three vector sizes.

Three rotation functions in `src/vec3.js` declare their two temporary arrays in separate statements, so that each has a type comment.

Run `node verifyscript-repro.mjs` separately to reproduce interpolation endpoint errors in three vector modules and eight cases where overlapping typed-array views corrupt a matrix. The script passes when it observes the documented behavior.
