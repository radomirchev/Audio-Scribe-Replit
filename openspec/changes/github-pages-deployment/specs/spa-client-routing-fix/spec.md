## ADDED Requirements

### Requirement: React Router configured with GitHub Pages basename
The React Router (or equivalent client routing library) SHALL be configured with `basename="/Audio-Scribe-Replit/"` so that all internal navigation, links, and programmatic routing operate within the subdirectory context.

#### Scenario: Internal links navigate within subdirectory
- **WHEN** a user clicks an internal navigation link (e.g., `<Link to="/editor">`)
- **THEN** the browser navigates to `https://username.github.io/Audio-Scribe-Replit/editor`
- **AND** the URL updates correctly without full page reload

#### Scenario: Programmatic navigation respects basename
- **WHEN** code calls `navigate('/transcriptions')` or similar navigation API
- **THEN** the application navigates to `https://username.github.io/Audio-Scribe-Replit/transcriptions`
- **AND** browser history is updated correctly

#### Scenario: Route parameters work with basename
- **WHEN** a route with parameters exists (e.g., `/project/:id`) and is navigated to
- **THEN** the URL is `https://username.github.io/Audio-Scribe-Replit/project/123`
- **AND** the application correctly extracts and uses the `:id` parameter

### Requirement: Client-side routing handles deep links on GitHub Pages
The application SHALL correctly handle direct navigation to any deep URL path (e.g., a user bookmarking `/Audio-Scribe-Replit/editor/`) and load the correct component without server-side routing.

#### Scenario: Direct link to nested route loads correct view
- **WHEN** a user directly navigates to `https://username.github.io/Audio-Scribe-Replit/editor/project-123`
- **THEN** the application loads without a 404 error
- **AND** the editor component for project-123 is displayed

#### Scenario: Refresh on nested route maintains state or navigates correctly
- **WHEN** user is on `/Audio-Scribe-Replit/transcriptions/file-456` and hits browser refresh
- **THEN** the correct view loads without errors
- **AND** component state is initialized correctly

### Requirement: Asset paths updated for subdirectory context
All relative asset paths (images, fonts, data files not bundled by Vite) SHALL be adjusted or served with the correct base path so they load from the GitHub Pages subdirectory.

#### Scenario: Public assets load from subdirectory
- **WHEN** the app references a public asset like `/public/audio-file.mp3`
- **THEN** the browser requests `https://username.github.io/Audio-Scribe-Replit/audio-file.mp3`
- **AND** the asset loads successfully without 404

