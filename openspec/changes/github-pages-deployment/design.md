## Context

Audio-Scribe is a Vite + React + TypeScript application with client-side routing. Currently it is not configured for GitHub Pages deployment. GitHub Pages has two key constraints:

1. **Subdirectory Deployment**: User/organization repositories deploy from `https://username.github.io/repo-name/`, requiring all assets and routes to respect a base path prefix.
2. **Static Hosting Only**: No server-side routing available; all routing must be client-side via JavaScript.

The app uses React with likely client-side routing (React Router or similar). Current build and deploy processes are manual or undefined.

**Current State:**
- Vite configured without GitHub Pages base path
- No GitHub Actions workflow for automated deployment
- Client routing may not account for subdirectory prefix
- No `gh-pages` branch or deployment infrastructure

## Goals / Non-Goals

**Goals:**
- Configure Vite to build with the correct `base` path for GitHub Pages subdirectory
- Ensure all CSS, JS, and static assets load correctly from the subdirectory
- Fix client-side routing to work with GitHub Pages URL structure
- Implement automated CI/CD via GitHub Actions (build on push, deploy to `gh-pages` branch)
- Enable GitHub Pages serving from the `gh-pages` branch
- Provide clear deployment and rollback procedures

**Non-Goals:**
- Custom domain setup (users can add this separately)
- Performance optimization beyond GitHub Pages constraints
- Adding new features to the application
- Server-side rendering or API changes

## Decisions

### 1. **Vite Base Path Configuration**
**Decision:** Set `base: '/Audio-Scribe-Replit/'` in `vite.config.ts`

**Rationale:** This ensures all dev and prod builds reference assets relative to the GitHub Pages subdirectory. Vite will automatically prepend this path to imports and asset references during build.

**Alternatives Considered:**
- Environment-based base path: More complex, not needed for single deployment target
- Runtime base path detection: Adds complexity; static config is simpler and more reliable

### 2. **Routing Strategy**
**Decision:** Configure React Router with `basename="/Audio-Scribe-Replit/"` to prefix all routes

**Rationale:** React Router's `basename` prop ensures internal navigation links and programmatic navigation work within the subdirectory context. This is standard practice for SPAs on GitHub Pages.

**Alternatives Considered:**
- Hash-based routing (`/#/path`): Works but less clean URLs; not recommended
- Server-side routing redirects: Not possible on GitHub Pages

### 3. **Deployment Mechanism**
**Decision:** Use GitHub Actions to build, generate a `gh-pages` branch, and push to GitHub Pages

**Workflow:**
1. Trigger: Push to `main` branch or manual dispatch
2. Build: Run `npm run build` to generate `dist/` directory
3. Deploy: Use `peaceiris/actions-gh-pages` (community action) to push `dist/` to `gh-pages` branch
4. GitHub Pages: Configure repository to serve from `gh-pages` branch

**Rationale:** 
- Fully automated, no manual steps
- Industry standard for GitHub Pages deployment
- Reliable and well-maintained action
- Supports rollback via GitHub branch history

**Alternatives Considered:**
- Manual `gh-pages` command: Error-prone and not scalable
- Custom deployment script: Adds maintenance burden
- Deploy from `main` branch: Less clean separation of concerns

### 4. **Build Configuration**
**Decision:** Use Vite's default build output (`dist/`) as the deployment source

**Rationale:** Vite generates optimized, minified output ready for production. No additional processing needed.

### 5. **History and Rollback**
**Decision:** Maintain `gh-pages` branch history; rollback via GitHub branch reversion or re-deployment from a previous commit

**Rationale:** GitHub keeps full history; any past deployment can be restored by reverting to a previous commit and re-running the action.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| **Base path prefix hard-coded to `/Audio-Scribe-Replit/`** | If repo is renamed or moved, base path breaks. Mitigate: Document update steps clearly. Consider supporting env-based config if future flexibility needed. |
| **GitHub Actions secrets/permissions misconfigured** | Workflow fails silently or deploys fail. Mitigate: Use default GITHUB_TOKEN with appropriate permissions; test on a branch first. |
| **Browser caching of old assets** | Users see stale JS/CSS after deployment. Mitigate: Vite includes content hashes in filenames; cache busting works automatically. Recommend users do hard refresh if needed. |
| **SPA routing 404 on GitHub Pages** | Direct navigation to subpaths (e.g., `/Audio-Scribe-Replit/editor/`) fails. Mitigate: Use GitHub Pages' 404 redirect to `index.html` (not supported natively; requires workaround). **Action Item:** Verify app's 404 handling in tests. |

## Migration Plan

### Deployment Steps

1. **Update Vite Config**
   - Add `base: '/Audio-Scribe-Replit/'` to `vite.config.ts`
   - Test locally with `npm run build` and `npm run preview`

2. **Update React Router**
   - Wrap `<BrowserRouter>` with `basename="/Audio-Scribe-Replit/"` prop
   - Test route navigation in dev and preview modes

3. **Create GitHub Actions Workflow**
   - Add `.github/workflows/deploy.yml` with build and deploy jobs
   - Test workflow by pushing to a feature branch or triggering manually

4. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Set source to `gh-pages` branch
   - Save and wait for initial deployment

5. **Verify Deployment**
   - Navigate to `https://username.github.io/Audio-Scribe-Replit/`
   - Test all routes and navigation
   - Verify assets load correctly

### Rollback Strategy

If deployment fails or causes issues:
1. Identify the problematic commit in `main`
2. Revert or fix the commit
3. Push to `main`; GitHub Actions re-runs automatically
4. Or manually revert `gh-pages` branch to a previous commit via GitHub UI and wait for re-deployment

### Testing

- Local: `npm run build` and `npm run preview` to test the production build locally
- Staging: Push to a feature branch, manually trigger workflow, verify in GitHub Pages preview
- Production: Full test after merging to `main`

## Open Questions

1. **SPA 404 Handling**: Does the app currently have a 404 page? GitHub Pages doesn't natively support redirecting missing routes to `index.html`. May need JavaScript-based solution or careful testing.
2. **API/Backend**: Does the app call external APIs? Ensure CORS is configured correctly if deploying to a different domain.
3. **Environment Variables**: Are any environment variables needed for deployment? Should they be passed to the build step?
