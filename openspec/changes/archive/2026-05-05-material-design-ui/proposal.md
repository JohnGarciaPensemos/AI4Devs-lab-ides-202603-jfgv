## Why

The recruiter SPA currently uses ad hoc inline styles and plain HTML controls. A consistent **Material Design**–aligned surface improves perceived quality, readability, and accessibility (focus, touch targets, form affordances) without changing product behavior. This prepares the UI for future ATS screens while keeping the existing routes, API usage, and copy semantics intact.

## What Changes

- Adopt **Material UI** (`@mui/material` and required Emotion peers) as the component and theming layer for the existing React app.
- Wrap the app in **MUI theme + baseline** (CssBaseline, default or lightly customized palette/typography) so all current pages share one visual system.
- Refactor **existing** screens only (`App` shell/navigation, `HomePage`, `ManualCandidateIntakePage`) to use MUI primitives (e.g. `AppBar`, `Toolbar`, `Container`, `Typography`, `Button`, `TextField`, `Alert`, `Link` as router-aware where needed) while preserving layout intent, validation rules, success/error messaging, and **201** vs **200** handling.
- Align MUI **locale** with the existing Spanish/English toggle where MUI components expose locale (e.g. future inputs); for the current form, ensure no regression in i18n strings already in `manualCandidateIntake` resources.
- Update or add **frontend tests** only as needed for selectors/DOM structure changes; no new user journeys.

**Out of scope**

- New routes, API endpoints, fields, or business rules.
- Backend, database, or OpenAPI contract changes.
- Dark mode, custom design tokens beyond a reasonable default theme, or full MD3 migration unless trivially available with the chosen MUI version.
- New documentation files outside this OpenSpec change (per project convention); optional follow-up to mention MUI in `docs/spec/architecture/frontend-react.md` can be a separate docs task if desired.

## Capabilities

### New Capabilities

- `ui-material-design`: Normative requirements for Material-aligned presentation of the existing recruiter UI shell and manual candidate intake, without functional additions.

### Modified Capabilities

- `ats-foundation`: Clarifies that the React frontend may rely on a shared Material-themed component layer for consistent ES/EN recruiter UI; no change to multi-tenant or domain rules.

## Impact

- **Frontend**: `frontend/package.json` / lockfile, `App.tsx`, `HomePage`, `ManualCandidateIntakePage`, possibly `App.css` trim or removal of redundant rules, Jest/RTL tests if queries break.
- **Backend**: None.
- **Cross-cutting**: i18n copy unchanged; ensure a11y labels and `aria-*` behavior remain equivalent or better with MUI.
