# VerifyScript study of glMatrix

Use the [VerifyScript CLI](https://github.com/bhouston/verifyscript) and Node 26 from this checkout.

```sh
vsc check --isolated src/vec2.js src/vec3.js src/vec4.js src/mat2.js src/mat2d.js src/mat3.js src/mat4.js src/quat.js src/quat2.js src/common.js
node verification/writes.mjs
vsc check verification/writes.ts
node verifyscript-repro.mjs
```

The first command checks 38 annotated JavaScript functions. Read each contract for the input restrictions. Distance and length checks use bounded integer or binary coordinates. Formatting assumes safe integers. The larger determinant checks use diagonal matrices.

The next two commands check writes in 135 routines separately. The generator copies statements preceding the final return into typed functions with explicit array lengths. The contracts check ordinary dense arrays, including equal-length aliases. They exclude typed-array rounding, shared backing buffers and the returned reference. In some transforms the proof covers only the copied and constant slots. The generated file is disposable.

The last command reproduces interpolation endpoint errors in three vector modules and eight cases where overlapping typed-array views corrupt a matrix. The script passes when it observes the documented behavior.
