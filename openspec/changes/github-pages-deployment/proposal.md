## Why

The Audio-Scribe application is currently built with Vite and uses client-side routing via React, but is not configured for GitHub Pages deployment. GitHub Pages serves from a subdirectory (e.g., `https://username.github.io/Audio-Scribe-Replit/`) which breaks relative URL routing and asset loading in single-page applications. Additionally, there is no automated deployment workflow. The app needs proper configuration, routing fixes, and a GitHub Actions workflow to enable seamless deployment and hosting on GitHub Pages with fully functional navigation.

## What Changes

- Configure Vite build output with the correct `base` path for GitHub Pages subdirectory
- Fix client-side React routing to handle GitHub Pages URL structure
- Ensure all assets (CSS, JS, images) load correctly from the subdirectory
- Add GitHub Actions workflow for automated build and deployment on push to main
- Create comprehensive deployment documentation

## Capabilities

### New Capabilities
- `vite-github-pages-config`: Configure Vite build system to output assets with correct base path for GitHub Pages subdirectory deployment
- `spa-client-routing-fix`: Fix React Router and asset paths to work correctly on GitHub Pages with subdirectory structure
- `github-actions-deployment`: Implement automated CI/CD workflow using GitHub Actions to build and deploy to GitHub Pages on code push

### Modified Capabilities
<!-- No existing capabilities have spec-level requirement changes -->

## Impact

**Affected Code & Files:**
- `vite.config.ts`: Needs base path configuration
- `client/src/App.tsx`: Router configuration may need updates
- `client/index.html`: Asset path handling
- Root of repository: New `.github/workflows/deploy.yml` file
- Build output structure and deployment process

**APIs & Dependencies:**
- Vite configuration API
- React Router v6+ (or routing library in use)
- GitHub Actions API

**Systems:**
- Build pipeline
- Deployment infrastructure
- Application routing and navigation
