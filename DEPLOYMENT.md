# GitHub Pages Deployment Guide

This document explains how to deploy Audio-Scribe to GitHub Pages and verify the deployment.

## Prerequisites

- Repository is hosted on GitHub
- You have push access to the repository
- Node.js 20+ and npm installed locally (for testing)

## Automated Deployment

The deployment process is **fully automated** via GitHub Actions. No manual steps required beyond initial setup!

### How It Works

1. Push code to the `main` branch
2. GitHub Actions automatically:
   - Installs dependencies
   - Builds the application
   - Deploys to GitHub Pages

The workflow file is located at [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

### Initial Setup (One-Time)

1. **Enable GitHub Pages in Repository Settings**
   - Go to repository **Settings** → **Pages**
   - Under "Build and deployment" section:
     - Source: Select "Deploy from a branch"
     - Branch: Select `gh-pages` / `root`
   - Click "Save"

2. **Verify Deployment**
   - GitHub Pages is now enabled
   - The site URL will appear: `https://username.github.io/Audio-Scribe-Replit/`
   - Initial deployment may take 1-2 minutes

## Testing Locally

Before deploying, test the production build locally:

```bash
# Install dependencies
npm install

# Build the application
npm run build

# Preview the production build
npm run preview
```

Then open `http://localhost:4173/Audio-Scribe-Replit/` in your browser.

### What to Test

- [ ] Home page loads correctly
- [ ] Navigation between routes works (no full page reloads)
- [ ] All images and assets load (check DevTools Network tab)
- [ ] Deep links work: directly navigate to any URL like `/Audio-Scribe-Replit/editor/`
- [ ] Browser back/forward buttons work
- [ ] No 404 errors in console or Network tab

## Verification After Deployment

1. **Visit the Live Site**
   - Open `https://username.github.io/Audio-Scribe-Replit/`
   - Should load the same as local preview

2. **Test Navigation**
   - Click through all navigation links
   - Verify URLs include `/Audio-Scribe-Replit/` prefix
   - No 404 errors should appear

3. **Check DevTools**
   - Open Browser DevTools (F12)
   - Network tab: All assets should return 200 status
   - Console: No JavaScript errors
   - Check for any failed asset requests

## Redeploying

### Automatic Redeploy
Just push to `main` branch - GitHub Actions handles the rest!

```bash
git add .
git commit -m "Update feature"
git push origin main
```

### Manual Redeploy
If you need to redeploy without code changes:

1. Go to repository **Actions** tab
2. Select **"Deploy to GitHub Pages"** workflow
3. Click **"Run workflow"** button
4. Select branch: **main**
5. Click **"Run workflow"**

The deployment will start immediately.

## Rollback

If deployment causes issues:

### Option 1: Revert Previous Commit
```bash
git revert HEAD
git push origin main
```
GitHub Actions will automatically redeploy with the previous version.

### Option 2: Manual Rollback via GitHub
1. Go to repository **Settings** → **Pages**
2. Check deployment history
3. Previous deployments remain in `gh-pages` branch history
4. Push a fixed version to `main` to redeploy

## Troubleshooting

### Issue: GitHub Pages shows 404 for all routes

**Cause**: GitHub Pages doesn't natively support client-side SPA routing without special configuration.

**Solution**: The application uses client-side routing (wouter) which handles this. Make sure:
- Base path in `vite.config.ts` is set to `'/Audio-Scribe-Replit/'`
- Router in `client/src/App.tsx` has `base="/Audio-Scribe-Replit/"` prop
- `index.html` contains the same path prefixes

### Issue: Assets (CSS, JS, images) return 404

**Cause**: Base path configuration not applied correctly.

**Solution**:
1. Verify `vite.config.ts` contains `base: "/Audio-Scribe-Replit/"`
2. Run `npm run build` and check generated `index.html`
3. All asset URLs should start with `/Audio-Scribe-Replit/`

Example correct URL: `/Audio-Scribe-Replit/assets/index-DDbzZygX.js`

### Issue: Workflow fails to build

**Check logs**:
1. Go to repository **Actions** tab
2. Click the failed workflow run
3. Expand "Build" job to see error details

Common fixes:
- Ensure `package.json` dependencies are correct
- Check Node.js version in workflow matches project requirements
- Verify no uncommitted `node_modules` changes

### Issue: Site takes too long to load

**First load may be slow** (up to 2-3 minutes) as GitHub Pages builds the action.

**Subsequent loads** should be fast. If consistently slow:
- Check Network tab in DevTools
- Verify CDN assets (Google Fonts, etc.) load quickly
- Check application bundle size in build output

## Configuration Reference

### Vite Configuration
File: `vite.config.ts`
```typescript
export default defineConfig({
  base: "/Audio-Scribe-Replit/",  // ← GitHub Pages subdirectory
  // ... rest of config
});
```

### Router Configuration
File: `client/src/App.tsx`
```tsx
<Router base="/Audio-Scribe-Replit/">
  {/* Routes */}
</Router>
```

### GitHub Actions Workflow
File: `.github/workflows/deploy.yml`
- Triggers on: push to `main` or manual dispatch
- Builds to: `dist/public`
- Deploys to: `gh-pages` branch via GitHub Pages

## Support & Documentation

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#github-pages)
- [Audio-Scribe Repository](https://github.com/username/Audio-Scribe)

## Summary of Changes Made

✅ Vite configured with `/Audio-Scribe-Replit/` base path  
✅ Router configured with `/Audio-Scribe-Replit/` basename  
✅ GitHub Actions deployment workflow created  
✅ Build tested locally with correct asset paths  

**Status**: Ready for deployment! 🚀
