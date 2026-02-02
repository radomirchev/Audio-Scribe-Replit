## ADDED Requirements

### Requirement: Vite build configured with GitHub Pages base path
The Vite build system SHALL be configured with `base: '/Audio-Scribe-Replit/'` to ensure all assets and relative imports are prefixed with the repository subdirectory path during both development and production builds.

#### Scenario: Development server respects base path
- **WHEN** the development server is started with `npm run dev`
- **THEN** asset imports and links are prefixed with `/Audio-Scribe-Replit/` in the served HTML

#### Scenario: Production build includes base path
- **WHEN** `npm run build` is executed
- **THEN** the generated `dist/index.html` contains asset references prefixed with `/Audio-Scribe-Replit/`
- **AND** CSS and JavaScript files are imported with the correct subdirectory prefix

#### Scenario: Static assets load from correct subdirectory
- **WHEN** the built application is served from `https://username.github.io/Audio-Scribe-Replit/`
- **THEN** all CSS, JavaScript, images, and other static assets load without 404 errors
- **AND** browser DevTools network tab shows requests to `https://username.github.io/Audio-Scribe-Replit/assets/*`

### Requirement: Vite preview mode matches production behavior
The `npm run preview` command SHALL serve the production build with the same base path configuration to allow local testing before deployment.

#### Scenario: Preview build serves with base path
- **WHEN** `npm run preview` is executed and the preview server is accessed at `http://localhost:4173/Audio-Scribe-Replit/`
- **THEN** all assets and routes function identically to the production GitHub Pages deployment
- **AND** no 404 errors occur for assets

