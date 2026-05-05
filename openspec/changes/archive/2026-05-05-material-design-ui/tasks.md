## 1. Dependencies and app shell

- [x] 1.1 Add `@mui/material`, `@emotion/react`, and `@emotion/styled` to `frontend`; run install and confirm versions resolve with React 18 / CRA 5
- [x] 1.2 Create a small `theme.ts` (or inline) exporting `createTheme()` result; wrap `App` content in `ThemeProvider` and `CssBaseline`
- [x] 1.3 Replace the ad hoc `<nav>` in `App.tsx` with MUI `AppBar`/`Toolbar` (or equivalent): keep the same links, locale toggle behavior, and i18n strings

## 2. Pages — visual refactor only

- [x] 2.1 Refactor `HomePage` to use MUI `Container`, `Typography`, and buttons/links consistent with the shell; no new copy or navigation targets
- [x] 2.2 Refactor `ManualCandidateIntakePage` to use MUI `TextField`, `Button`, `Alert`, `Stack`/`Box` (or `Grid`) for layout; preserve all validation rules, `FormData` construction, file input constraints, and API response handling
- [x] 2.3 Trim or adjust `App.css` / global styles so they do not conflict with MUI baseline (remove redundant resets if safe)

## 3. Internationalization and accessibility

- [x] 3.1 Ensure every interactive control still has an accessible name (`label`, `aria-label`, or `InputLabel` equivalent) matching ES/EN resources
- [x] 3.2 If MUI locale APIs are used, sync with the existing `locale` state (`es` | `en`) without introducing new user-facing behavior

## 4. Verification

- [x] 4.1 Update frontend unit tests (`App.test.tsx`, `ManualCandidateIntakePage.test.tsx`) for any selector/DOM changes; keep coverage of validation and success branches
- [x] 4.2 Run `npm test` and `npm run build` in `frontend/`
- [ ] 4.3 Manual smoke: toggle language, submit valid form, trigger field errors, confirm **201** vs **200** messages still appear correctly
