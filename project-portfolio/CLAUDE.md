# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server with HMR at localhost:5173
npm run build    # Type-check then bundle for production (tsc -b && vite build)
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```

No test runner is configured yet.

## Architecture

This is a React 19 + TypeScript portfolio site scaffolded with Vite 8. It is currently in early/starter state — `src/App.tsx` is the only component and serves as the entire application.

- **Entry**: `index.html` → `src/main.tsx` → `src/App.tsx`
- **Styling**: Global styles in `src/index.css`; component styles in `src/App.css`
- **Assets**: Static images in `src/assets/`; SVG icon sprite at `public/icons.svg` (referenced via `<use href="/icons.svg#icon-name">`)
- **Build**: `@vitejs/plugin-react` uses Oxc for transforms. Two `tsconfig` files split concerns: `tsconfig.app.json` (browser/src) and `tsconfig.node.json` (vite config)
- **ESLint**: Flat config (`eslint.config.js`) with `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`. Currently uses `tseslint.configs.recommended` (not type-aware); upgrade to `recommendedTypeChecked` for stricter rules in production
