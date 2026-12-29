# VerifyScript study of glMatrix

This study checks the annotated JavaScript functions in isolation. Other functions and their calls are outside the proofs.

Interpolation missed the endpoint for 2D, 3D and 4D vectors. Run `node verifyscript-repro.mjs` with Node 24 or newer to reproduce the observed behavior. The script passes when it observes the bug.

With the [VerifyScript CLI](https://github.com/bhouston/verifyscript) on your path, run this command from the repository root.

```sh
vsc check --isolated src/vec2.js src/vec3.js src/vec4.js src/mat2.js src/mat3.js src/mat4.js src/mat2d.js src/quat2.js
```
