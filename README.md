# Book Catalog

## Task

Link to the assignment document: https://drive.google.com/file/d/1RBRcuH-_oAvtjem5Xs0c4NXZ8I38aYyH/view

## How to run the app

Prerequisites: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Production build (optimized):

```bash
npm run build
```

The build output will be in `dist/` and contains only:
- `index.html`
- `app.js`
- `assets/` (icons)

## Folder structure

- `src/`: application source code (vanilla JS modules)
  - `api/`: Open Library API client
  - `store/`: localStorage-backed stores (favorites, theme)
  - `ui/`: DOM rendering helpers (cards, statuses)
  - `utils/`: small utilities (e.g. debounce)
- `public/assets/`: static icons copied to `dist/assets/` during build
- `dist/`: production build output (generated)
