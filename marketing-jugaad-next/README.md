# Marketing Jugaad — Next.js conversion

Requires Node.js 20.9+ (Node 22 recommended).

```bash
npm install
npm run dev
```
Open http://localhost:3000. For production: `npm run build` then `npm start`.

React components preserve the original V2 markup, CSS and inline SVG. React state handles menu, portfolio filtering, service dialogs and inquiry status. The form opens a mailto draft; no backend is included. External Unsplash images require internet. This is a single-page conversion, matching the original, not a new multi-page site. CSS motion is retained rather than adding animation dependencies.
