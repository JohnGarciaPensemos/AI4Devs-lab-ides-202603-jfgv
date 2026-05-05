# UI — Material Design (recruiter SPA)

## Purpose

Normative requirements for Material-aligned presentation of the recruiter shell and manual candidate intake flows, without expanding routes, APIs, or domain behavior beyond styling and component conventions.

## Requirements

### Requirement: Material-aligned recruiter shell

The recruiter SPA MUST use Material UI theming and layout primitives for the top-level shell (navigation and page container) so spacing, typography, and controls follow Material Design conventions.

#### Scenario: Navigation matches prior destinations

- **WHEN** a user loads the application
- **THEN** the shell MUST expose navigation to the home route and the manual candidate intake route with the same paths as before this change
- **AND** the language toggle MUST continue to switch between Spanish and English for strings sourced from existing i18n maps

### Requirement: Material-styled manual intake form

The manual candidate intake screen MUST present the same fields, optional CV upload, validation rules, and submit behavior using Material UI form components (for example text fields, buttons, alerts) while preserving client-side validation and server response handling.

#### Scenario: Validation unchanged

- **WHEN** required fields are missing or invalid
- **THEN** the UI MUST block submit with field-level feedback equivalent to the pre-MUI behavior
- **AND** error copy MUST still come from the existing locale resources

#### Scenario: Success messaging unchanged

- **WHEN** the API responds with **201** vs **200** (or equivalent `created` flag)
- **THEN** the UI MUST show the same distinct success messaging as before this change

### Requirement: No functional expansion

This requirement MUST NOT add routes, API calls, domain fields, or new user capabilities beyond visual and presentational updates.

#### Scenario: Regression guard

- **WHEN** the change is complete
- **THEN** automated frontend tests MUST still assert required-field validation and success handling paths for the manual intake flow
- **AND** the backend MUST require no new endpoints or schema changes for this UI work
