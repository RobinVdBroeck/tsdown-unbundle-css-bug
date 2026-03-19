This repo is a minimal reproducable example for a tsdown bug, where css does not
work together with unbundle.

Has 3 button packages, all identical except for their tsdown config:

| Package     | unbundle | css type    | works |
| ----------- | -------- | ----------- | ----- |
| ui-button-1 | true     | plain css   | false |
| ui-button-2 | false    | plain css   | true  |
| ui-button-3 | true     | css modules | true  |

How to run:

- `pnpm install`
- `pnpm -r build`
- `pnpm --filter app dev`
