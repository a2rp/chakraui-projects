# Chakra UI Learning Hub

A multi-route, frontend-only learning workspace for practicing Chakra UI v3 through interactive component demos and realistic interface patterns.

![Chakra UI Learning Hub preview](./public/preview.png)

## What it covers

| Route | Topics and working examples |
| --- | --- |
| `/` | Learning paths, component areas, project overview |
| `/foundations` | Responsive grid, spacing scale, semantic color palettes |
| `/typography-icons` | Type hierarchy, labeled icon actions, accessible names |
| `/forms-inputs` | Inputs, textarea, select, checkbox, switch, inline validation |
| `/buttons-actions` | Button hierarchy, loading/success, favorite and count actions |
| `/data-display` | Stats, searchable project table, badges, progress indicators |
| `/feedback-overlays` | Alerts, dialog, drawer, popover, tooltip, confirmation feedback |
| `/navigation` | Breadcrumbs, interactive tabs, pagination, route links |
| `/utilities` | Disclosure, clipboard action, show/hide value, empty state |
| `/theme-studio` | Palette, radius, density and light/dark mode preview |
| `/patterns` | Interactive issue board with create, filter and status changes |

## Built with

- React and Vite
- Chakra UI v3 and Emotion
- React Router
- Lucide icons
- `next-themes` for color mode

All examples run in the browser. Forms and board changes are demo state; there is no API, database, account system, or persistence backend.

## Run locally

```bash
npm install
npm run dev
```

Validate and preview a production build:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
public/                 Logo, favicon, and social preview
src/components/         Shared shell, route helpers, and Chakra provider
src/pages/              One learning route per component topic
src/components/ui/      Chakra system, provider, and color-mode hook
src/config.js           Site metadata and route registry
```

## Screenshots

The root `screenshot.png` shows the current app. More route screenshots will be added as part of the final walkthrough.

## License and author

MIT © 2026. Built by [Ashish Ranjan](https://www.ashishranjan.net).
