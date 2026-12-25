# 07 - Custom Multi-Brand Design System and Component Kit

Forma System Studio is a frontend-only Chakra UI v3 design system playground. Switch between three brand identities, preview semantic light and dark themes, and explore reusable component recipes.

**Live demo:** [07-custom-multi-brand-design-system.vercel.app](https://07-custom-multi-brand-design-system.vercel.app)

![Forma System Studio overview](screenshot.png)

## Features

- Configure the app with `createSystem(defaultConfig, config)`.
- Define brand color scales, neutral colors, typography, spacing, radii, shadows, and durations with `defineTokens`.
- Define semantic canvas, panel, foreground, border, and brand tokens for light and dark modes.
- Switch between Indigo, Teal, and Coral brand palettes. The active brand and mode persist in local browser storage.
- Generate and copy the active brand's Chakra token configuration.
- Build Button, Badge, and Input variants with `defineRecipe`.
- Style compound cards with a `defineSlotRecipe`.
- Create a branded surface primitive with Chakra's `chakra()` factory.
- View responsive examples and use the brand switcher and theme toggle at each route.
- Use the supplied A&R logo and a footer link to Ashish Ranjan's website.

## Routes

| Route | Contents |
| --- | --- |
| `/` | System overview, active palette, and architecture summary |
| `/brand-studio` | Brand presets, generated color scales, semantic colors, and copyable token config |
| `/component-kit` | Button, badge, form, slot recipe, and Chakra factory examples |

## Screenshots

### System overview

![System overview](screenshots/01-system-overview.png)

### Brand studio

![Brand studio](screenshots/02-brand-studio.png)

### Teal brand in dark mode

![Multi-brand dark mode](screenshots/03-multi-brand-dark-mode.png)

### Component kit

![Component kit](screenshots/04-component-kit.png)

### Mobile brand studio

![Mobile brand studio](screenshots/05-mobile-brand-studio.png)

### Mobile navigation

![Mobile navigation](screenshots/06-mobile-navigation.png)

## Run locally

```bash
cd projects/07-custom-multi-brand-design-system-and-component-kit
npm install
npm run dev
```

Validate the app with:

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

All brand configuration is local to the browser. The project has no backend or account sign-in.

## License

MIT. See [LICENSE](LICENSE).
