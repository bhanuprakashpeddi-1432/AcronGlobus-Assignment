# Deployment Guide - Justadmin Dashboard

## Quick Start (Development)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - The dashboard should load immediately

## Production Build

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build Locally

```bash
npm run preview
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts to deploy your project

**Or use Vercel's GitHub integration:**
- Push your code to GitHub
- Import the repository in Vercel dashboard
- Vercel will auto-detect Vite and deploy

### Option 2: Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist/` folder to Netlify's deploy page

**Or use Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 3: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/Assignment1/', // Replace with your repo name
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

### Option 4: Static Hosting (Any Provider)

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the contents of the `dist/` folder to your hosting provider

## Environment Variables

If you need to add environment variables:

1. Create `.env` file in root:
   ```
   VITE_API_URL=https://api.example.com
   ```

2. Access in code:
   ```javascript
   const apiUrl = import.meta.env.VITE_API_URL
   ```

## Performance Optimization

The production build automatically includes:
- ✅ Minified JavaScript and CSS
- ✅ Tree-shaking (removes unused code)
- ✅ Code splitting
- ✅ Asset optimization
- ✅ Gzip compression ready

## Browser Support

Supports all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Port Already in Use

If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Build Errors

Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Styling Issues

Ensure Tailwind is processing correctly:
```bash
npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch
```

## File Size Analysis

To analyze bundle size:

1. Install analyzer:
   ```bash
   npm install --save-dev rollup-plugin-visualizer
   ```

2. Update `vite.config.js`:
   ```javascript
   import { visualizer } from 'rollup-plugin-visualizer';
   
   export default defineConfig({
     plugins: [react(), visualizer()],
   })
   ```

3. Build and check `stats.html`

## Security Headers

For production, add these headers (in your hosting provider):

```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

## Monitoring

Consider adding:
- Google Analytics for usage tracking
- Sentry for error monitoring
- Lighthouse CI for performance monitoring

---

**Note**: This is a frontend-only application. For full-stack deployment with backend, additional configuration will be needed.
