# VerifyScript study of glMatrix

With Node 26 and the project dependencies installed, run the checks from the repository root.

```sh
npm run verify
```

VerifyScript first checks 38 annotated JavaScript functions. Read each contract for the input restrictions. Distance and length checks use bounded integer or binary coordinates. Formatting assumes safe integers. The larger determinant checks use diagonal matrices.

The script then generates and checks the writes in 135 routines separately. The generator copies statements preceding the final return into typed functions with explicit array lengths. The contracts check ordinary dense arrays, including equal-length aliases. They exclude typed-array rounding, shared backing buffers and the returned reference. In some transforms the proof covers only the copied and constant slots. The generated file is disposable.

Run `node verifyscript-repro.mjs` separately to reproduce interpolation endpoint errors in three vector modules and eight cases where overlapping typed-array views corrupt a matrix. The script passes when it observes the documented behavior.
