# VerifyScript study of glMatrix

With Node 26 and the project dependencies installed, run the checks from the repository root.

```sh
npm run verify
```

VerifyScript first checks 237 annotated JavaScript functions. Read each contract for the input restrictions.

- 180 of them write to an output array and return it. Their contracts check that every write is in bounds, that the function returns the array it received and, for most of them, the value of the written slots. An input of the same length may be the output array itself. For 11 of them the contract states only the returned array.
- Distance and length checks use bounded integer or binary coordinates. Formatting assumes safe integers. The larger determinant checks use diagonal matrices.
- The `equals` contracts for matrices and dual quaternions state that `NaN` equals nothing. The angle contracts give bounds for coordinates up to one million in 2D and up to one in 3D.

The contracts describe ordinary dense arrays of exact length. They exclude the rounding of `Float32Array` and views that share a buffer.

The script then generates and checks the writes in 135 routines separately. The generator copies the statements before the final return into typed functions with explicit array lengths. It includes the three vector `scale` functions, which have no contract in `src`. The generated file is disposable.

Three rotation functions in `src/vec3.js` declare their two temporary arrays in separate statements, so that each has a type comment.

Run `node verifyscript-repro.mjs` separately to reproduce interpolation endpoint errors in three vector modules and eight cases where overlapping typed-array views corrupt a matrix. The script passes when it observes the documented behavior.
