# NativeWind v5 RTL Bugs

Reproduction of 3 bugs in `react-native-css` (used by NativeWind v5 `5.0.0-preview.4`).

## Bugs

| # | Bug | Branch (bug) | Branch (fix) |
|---|-----|-------------|-------------|
| 1 | `text-left` (any text-align) on `<TextInput>` crashes with "undefined is not a function" | `issue-1-textinput-crash` | `issue-1-textinput-crash-fix` |
| 2 | `rtl:`/`ltr:` variants silently dropped — lightningcss downcompiles `:dir()` to `:lang()` which is unhandled | `issue-2-rtl-variant-dropped` | `issue-2-rtl-variant-dropped-fix` |
| 3 | `text-start`/`text-end` silently dropped — `parseTextAlign` rejects logical values | `issue-3-text-start-end` | `issue-3-text-start-end-fix` |

## Running

```bash
npm install
npx expo run:ios     # or npx expo run:android
```

To test RTL: press "Force RTL" button, then fully restart the app.

## Fix branches

Each `-fix` branch applies a `patch-package` patch to `react-native-css` that demonstrates the fix.
