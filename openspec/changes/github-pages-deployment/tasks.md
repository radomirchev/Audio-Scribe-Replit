## 1. Vite Configuration for GitHub Pages

- [ ] 1.1 Read current vite.config.ts to understand existing configuration
- [ ] 1.2 Add `base: '/Audio-Scribe-Replit/'` to Vite config
- [ ] 1.3 Test development build with `npm run dev` to ensure assets load correctly
- [ ] 1.4 Run `npm run build` and verify dist folder contains properly prefixed asset references
- [ ] 1.5 Test production preview with `npm run preview` and navigate to `http://localhost:4173/Audio-Scribe-Replit/`

## 2. React Router Configuration for GitHub Pages

- [ ] 2.1 Locate the main React Router setup in client/src/App.tsx or routing file
- [ ] 2.2 Wrap BrowserRouter with `basename="/Audio-Scribe-Replit/"` prop
- [ ] 2.3 Test internal navigation links work correctly (no full page reloads)
- [ ] 2.4 Test programmatic navigation with `navigate()` or equivalent
- [ ] 2.5 Test deep link navigation (direct URL entry) for all main routes
- [ ] 2.6 Verify browser history (back/forward buttons) work correctly

## 3. Asset Path Configuration

- [ ] 3.1 Identify all public assets in client/public directory
- [ ] 3.2 Update any hardcoded asset paths (images, fonts, etc.) to use relative paths or Vite imports
- [ ] 3.3 Verify bundled assets (CSS, JS) load from Vite without manual adjustment
- [ ] 3.4 Test that all public assets are accessible at `https://username.github.io/Audio-Scribe-Replit/assets/*`
- [ ] 3.5 Confirm no 404 errors in browser DevTools for assets

