## ADDED Requirements

### Requirement: GitHub Actions workflow automates build on push
A GitHub Actions workflow file SHALL exist at `.github/workflows/deploy.yml` that automatically builds the application whenever code is pushed to the `main` branch.

#### Scenario: Workflow triggers on main branch push
- **WHEN** a commit is pushed to the `main` branch
- **THEN** the GitHub Actions workflow is automatically triggered
- **AND** the workflow runs the build command `npm run build`

#### Scenario: Build succeeds and generates dist directory
- **WHEN** the workflow build job executes
- **THEN** the build completes without errors
- **AND** a `dist/` directory is created with compiled assets

#### Scenario: Build job logs are visible
- **WHEN** the workflow runs
- **THEN** build logs are visible in the GitHub Actions tab of the repository
- **AND** any build errors are clearly reported

### Requirement: GitHub Actions workflow deploys to gh-pages branch
The workflow SHALL deploy the built `dist/` directory to the `gh-pages` branch, which GitHub Pages serves as the live site.

#### Scenario: Deployment pushes dist to gh-pages
- **WHEN** the build job completes successfully
- **THEN** the deploy job pushes the contents of `dist/` to the `gh-pages` branch
- **AND** GitHub Pages automatically refreshes to serve the new content

#### Scenario: Deployment is atomic and rollbackable
- **WHEN** a deployment succeeds
- **THEN** the `gh-pages` branch contains the full built application
- **AND** previous commits in `gh-pages` are retained in git history for rollback

#### Scenario: Failed builds do not deploy
- **WHEN** the build job fails
- **THEN** the deploy job does not execute
- **AND** the `gh-pages` branch remains unchanged from the previous deployment

### Requirement: GitHub Pages is configured to serve from gh-pages branch
The repository settings SHALL be configured so that GitHub Pages serves content from the `gh-pages` branch.

#### Scenario: GitHub Pages settings updated
- **WHEN** repository settings are accessed in GitHub UI (Settings → Pages)
- **THEN** the source is set to `gh-pages` branch
- **AND** the site URL is displayed as `https://username.github.io/Audio-Scribe-Replit/`

#### Scenario: Site is live at GitHub Pages URL
- **WHEN** a deployment completes
- **THEN** the application is accessible at `https://username.github.io/Audio-Scribe-Replit/`
- **AND** navigating to the root URL loads the application

### Requirement: Deployment supports manual trigger
The workflow SHALL support manual triggering via the GitHub Actions UI for cases where a re-deployment is needed without code changes.

#### Scenario: Manual workflow dispatch available
- **WHEN** the workflow file includes `workflow_dispatch` trigger
- **THEN** a "Run workflow" button is visible in the Actions tab
- **AND** clicking it allows users to manually trigger a build and deploy

### Requirement: Deployment documentation is provided
Clear, step-by-step documentation SHALL exist explaining how to verify deployment and how to rollback if needed.

#### Scenario: Deployment documentation exists
- **WHEN** a user reads the project documentation or README
- **THEN** instructions include how to verify the GitHub Pages deployment
- **AND** rollback procedures are clearly documented

