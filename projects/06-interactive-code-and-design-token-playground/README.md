# 06 - Interactive Code and Design Token Playground

Token Studio is a frontend-only Chakra UI workspace for editing a brand theme, exploring generated design tokens, and previewing interface components. Theme settings are saved in the current browser with local storage.

![Token Studio theme editor](screenshot.png)

## Features

- Edit the brand color with Chakra UI's color picker or enter a hex value.
- Choose violet, blue, green, and coral presets and change the shared corner radius.
- Preview the active theme on a sample workspace dashboard and across the component gallery.
- Browse a generated 10-step brand color scale and copy token values.
- Copy a generated Chakra UI `createSystem` theme configuration.
- Browse a component gallery with category filters, text search, and pagination.
- Open the floating quick inspector to change the theme from any route.
- Expand the code token tree, use horizontal and vertical code scrolling, and switch light/dark appearance.
- Use responsive desktop and mobile navigation and layouts.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Theme Studio controls, live preview, and generated code |
| `/tokens` | Brand color scale, semantic values, and theme configuration |
| `/components` | Searchable and filterable component examples |

## Deployment

- **Production URL:** [06-interactive-code-and-design-toke.vercel.app](https://06-interactive-code-and-design-toke.vercel.app)
- **Vercel project:** `06-interactive-code-and-design-token-playground`
- The production URL was checked without a Vercel session and serves the app publicly. Vercel Authentication remains enabled for preview deployment URLs.

## Screenshots

### Theme Studio

![Theme Studio](screenshots/01-theme-studio.png)

### Live theme controls and inspector

![Live theme controls](screenshots/02-live-theme-controls.png)

### Token Explorer

![Token Explorer](screenshots/03-token-explorer.png)

### Component gallery

![Component gallery](screenshots/04-component-gallery.png)

### Mobile Theme Studio

![Mobile Theme Studio](screenshots/05-mobile-theme-studio.png)

### Mobile navigation

![Mobile navigation](screenshots/06-mobile-navigation.png)

## Run locally

```bash
cd projects/06-interactive-code-and-design-token-playground
npm install
npm run dev
```

Check the project with:

```bash
npm run lint
npm run build
```

## Stack

- React 19 and Vite
- Chakra UI v3
- React Router
- Lucide icons

## Demo data

The dashboard preview and component examples use local sample data. There is no backend, authentication, or external data service.

## License

MIT. See [LICENSE](LICENSE).
