## Context

The LTI ATS frontend is a Create React App TypeScript SPA with `react-router-dom`, manual i18n maps for the manual candidate flow, and no component library today. The user requested a **Material Design** look with **no new functionality**. `docs/spec/architecture/frontend-react.md` already calls for consistent ES/EN resources and accessible forms.

## Goals / Non-Goals

**Goals:**

- Introduce **Material UI** as the standard presentation layer for existing recruiter views.
- Provide a single **ThemeProvider** + **CssBaseline** at the app root; use MUI components for navigation, typography, buttons, text fields, alerts, and layout containers.
- Preserve all current behaviors: routing, form validation, file upload rules, API calls, and distinct success messages for new vs reused candidates.

**Non-Goals:**

- Product features, schema changes, or new pages.
- Replacing the i18n approach with a full i18next stack (unless already planned elsewhere).
- Pixel-perfect parity with Google’s marketing sites; “Material-like” via MUI defaults is sufficient.

## Decisions

1. **Library choice** — Use **MUI** (`@mui/material`, `@emotion/react`, `@emotion/styled`) as the de facto Material Design implementation for React.  
   *Alternatives:* MDUI, custom CSS only (rejected: higher effort to reach Material patterns); Tailwind + headless (rejected: not explicitly Material).

2. **Theming** — Start from **`createTheme()`** defaults with optional small tweaks (primary/secondary) that remain professional and ATS-appropriate; avoid large bespoke design systems in this change.

3. **Router integration** — Use MUI **`Button`** + **`component={RouterLink}`** or **`Link`** from MUI with `component` prop where it simplifies styling, **or** keep `react-router-dom` `Link` wrapped in MUI `Typography` — pick one pattern and use it consistently in the shell.

4. **Forms** — Replace native `<input>` / `<textarea>` with MUI **`TextField`** (and **`FormControl`/`FormHelperText`** as needed) while keeping the same controlled state and validation messages keyed off existing copy objects.

5. **Locale** — Wrap the tree in **`ThemeProvider`** and, where applicable, **`LocalizationProvider`** from `@mui/x-date-pickers` is **not** required until date pickers exist; if MUI core locale is needed for built-in aria copy, use **`theme` + document language** pattern or `useMemo` on locale switch — only wire what the installed MUI version supports without adding date-picker packages unnecessarily.

6. **Testing** — Prefer **`getByRole`** and labels; update tests if MUI changes accessible names. Do not weaken assertions on validation or success branches.

## Risks / Trade-offs

- **[Risk] Bundle size increase** → Acceptable for lab/MVP; monitor `npm run build` output.
- **[Risk] Test flakiness from async MUI portals** → Use RTL `findBy*` where needed; avoid snapshot-only tests for large trees.
- **Trade-off:** Some very custom inline layouts may map imperfectly to MUI grid; prefer `Stack`/`Grid2` for clarity without changing UX intent.

## Migration Plan

1. Add dependencies; verify `npm test` and `npm run build` in `frontend/`.
2. Introduce theme provider at root; migrate shell then pages bottom-up.
3. Remove or shrink redundant global CSS that fights MUI (e.g. raw `App.css` rules that duplicate resets).
4. Manual smoke: both locales, form submit success paths, validation errors.

## Open Questions

- Exact primary color (default MUI blue vs brand token) — default unless product supplies a palette.
- Whether to keep a minimal `App.css` for global overrides or rely entirely on theme overrides.
