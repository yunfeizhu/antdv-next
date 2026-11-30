# Select controlled value reproduction

The source example uses `antdv-next@1.8.3`, Vue `3.5.45`, and an override fixing `@v-c/select` at `1.3.4`. This keeps the reproduction stable after the core package is updated.

## Run

Use Node.js 22.18+ or 24+.

```bash
npm ci
npm run dev
```

Open the Vite URL shown in the terminal. All buttons and selects are Antdv Next components.

1. In **受控单选** (controlled single selection), choose **编辑权限** (write). The parent keeps its value as `read`, but the published Select displays the requested `write` option.
2. In **受控多选** (controlled multiple selection), select **编辑权限**. The parent array stays `["read"]`, but Select displays both permissions. The array is stored in a Vue ref and retains its identity across parent renders.
3. Clear the first Select. It emits an undefined value and clears its display even though the parent still supplies `read`.
4. **非受控对照** uses only `defaultValue`. Its display should change normally after selecting an option.
5. **重置示例** remounts the components and clears the event log.

Expected: controlled selects keep displaying their supplied values until the parent updates them; uncontrolled selects continue to update normally. A rejected change should still emit its proposed value.

## Standalone comparison builds

After cloning this branch, each `snapshots/*/index.html` can be opened directly without installing dependencies. These builds use the same `main.js` example.

| Folder | UI wrapper | Core Select | Result |
| --- | --- | --- | --- |
| `published` | npm 1.8.3 | npm 1.3.4 | Controlled changes incorrectly update the display |
| `wrapper` | patched Antdv Next | npm 1.3.4 | Default values remain uncontrolled; the core controlled-value bug remains |
| `core` | npm 1.8.3 | patched core | Controlled state works, but the old wrapper incorrectly turns defaultValue into a controlled value |
| `combined` | patched Antdv Next | patched core | Controlled values and uncontrolled defaults both work |

The UI patch is based on `antdv-next/antdv-next@cdf7081492eb86195b03c3cfbce34e7e89446a45`; the core patch is based on `antdv-next/vue-components@6409a0651dc2965fa82ec4ab10276aa185a86a28`.

Chrome 158.0.8127.37 checked all four builds at widths 1200 and 390, including selection, multiple selection, clearing, the uncontrolled comparison, and remounting. The `screenshots/` directory contains the selection and clear states for each build.

The wrapper change can be merged before the core release. Consumers need both the wrapper change and the released core fix for the complete correction; the local combined build demonstrates that result without depending on an unpublished version number.
