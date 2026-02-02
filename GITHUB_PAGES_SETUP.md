# Quick Setup for GitHub Pages Deployment

## One-Time GitHub Configuration

1. Go to your GitHub repository
2. Click **Settings** → **Pages**
3. Under "Build and deployment":
   - Source: "Deploy from a branch"
   - Branch: `gh-pages` / `root`
4. Click **Save**

That's it! Your site is now deployed at: `https://username.github.io/Audio-Scribe-Replit/`

## What Changed in the Code

✅ **vite.config.ts**: Added `base: "/Audio-Scribe-Replit/"`  
✅ **client/src/App.tsx**: Router configured with `base="/Audio-Scribe-Replit/"`  
✅ **.github/workflows/deploy.yml**: Automated build & deployment workflow  

## To Deploy

```bash
# Push to main branch - deployment happens automatically!
git add .
git commit -m "Your message"
git push origin main
```

## To Test Locally First

```bash
npm install
npm run build
npm run preview
# Open: http://localhost:4173/Audio-Scribe-Replit/
```

## Documentation

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed guide, troubleshooting, and rollback procedures.

## Next Steps

1. ✅ Push code to `main` branch
2. ⏳ Wait 1-2 minutes for GitHub Actions to build
3. ✅ Visit `https://username.github.io/Audio-Scribe-Replit/` to see your site live!

---

**Status**: All configuration complete. Ready to deploy! 🚀
