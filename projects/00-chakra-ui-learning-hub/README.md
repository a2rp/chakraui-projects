# Chakra UI Learning Hub

A multi-route, frontend-only learning workspace for practicing Chakra UI v3 through interactive component demos and realistic interface patterns.

**Live demo:** [00-chakra-ui-learning-hub.vercel.app](https://00-chakra-ui-learning-hub.vercel.app)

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
| `/component-catalog` | Working Carousel, Clipboard, locale formatting, plus docs-backed Navigation Menu, Tour, Rich Text Editor and catalog snippet patterns |
| `/styling-platform` | Responsive and conditional styles, CSS custom properties, motion preferences, token/type generation, server component boundaries and testing patterns |

## Built with

- React and Vite
- Chakra UI v3 and Emotion
- React Router
- Lucide icons
- `next-themes` for color mode
- Official Chakra UI component examples paired with local composition and platform guidance

All examples run in the browser. Forms and board changes are demo state; there is no API, database, account system, or persistence backend.

Some advanced compositions are added as Chakra CLI snippets instead of package exports. Their examples link to the official docs and show the setup command so the local source can be inspected and adapted. This hub covers major Chakra UI topics; it is not a claim that every API in the library has a full interactive demo.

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

The root `screenshot.png` shows the current overview. Fresh route captures are also available below.

| Overview | Foundations |
| --- | --- |
| ![Overview](./screenshots/overview.png) | ![Foundations](./screenshots/foundations.png) |

| Typography and icons | Forms and inputs |
| --- | --- |
| ![Typography and icons](./screenshots/typography-icons.png) | ![Forms and inputs](./screenshots/forms-inputs.png) |

| Buttons and actions | Data display |
| --- | --- |
| ![Buttons and actions](./screenshots/buttons-actions.png) | ![Data display](./screenshots/data-display.png) |

| Feedback and overlays | Navigation |
| --- | --- |
| ![Feedback and overlays](./screenshots/feedback-overlays.png) | ![Navigation](./screenshots/navigation.png) |

| Utilities | Theme studio |
| --- | --- |
| ![Utilities](./screenshots/utilities.png) | ![Theme studio](./screenshots/theme-studio.png) |

| Pattern playground |
| --- |
| ![Pattern playground](./screenshots/patterns.png) |

| Component catalog | Styling and platform |
| --- | --- |
| ![Component catalog](./screenshots/component-catalog.png) | ![Styling and platform](./screenshots/styling-platform.png) |

## License and author

MIT © 2026. Built by [Ashish Ranjan](https://www.ashishranjan.net).
