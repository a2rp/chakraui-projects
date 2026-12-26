# Tempo - Chakra UI Motion and Transition Studio

Tempo is a frontend-only, multi-route motion lab built with Chakra UI v3. It shows how transitions and interface motion can make state changes clear while respecting a reduced-motion preference.

**Live project:** [Open Tempo Motion Studio on Vercel](https://14-chakra-ui-motion-and-transition.vercel.app)

![Tempo motion studio overview](./screenshot.png)

## Routes and features

| Route | Demonstrates |
| --- | --- |
| `/` | Studio overview, motion examples, and route cards |
| `/transitions` | Interactive duration and easing controls with a live component preview |
| `/patterns` | Entrance, ongoing work, content reveal, and action feedback patterns |
| `/reduced-motion` | System preference detection, saved reduced-motion choice, and a behavior preview |

The theme toggle supports light and dark modes. The mobile navigation, route links, and motion preference controls work with a keyboard. Motion can be reduced through the app or the operating system's `prefers-reduced-motion` setting. Preferences are saved in local storage; the app does not send data to a backend.

## Screenshots - Light theme

| Overview | Transition controls |
| --- | --- |
| ![Tempo overview](./screenshots/light/01-overview.png) | ![Transition duration and easing controls](./screenshots/light/02-transition-controls.png) |

| Custom transition preview | Motion patterns |
| --- | --- |
| ![Expanded transition preview](./screenshots/light/03-transition-preview.png) | ![Entrance, loading, reveal, and feedback motion patterns](./screenshots/light/04-motion-patterns.png) |

| Follow system preference | Reduced motion enabled |
| --- | --- |
| ![System motion preference](./screenshots/light/05-follow-system.png) | ![Reduced motion preference enabled](./screenshots/light/06-reduced-preference.png) |

| Mobile navigation |
| --- |
| ![Tempo mobile navigation](./screenshots/light/07-mobile-navigation.png) |

## Run locally

```bash
npm install
npm run dev
```

Run the checks and production build with:

```bash
npm run lint
npm run build
```

## Stack

- React and Vite
- Chakra UI v3 and Emotion
- React Router
- React Icons

## License

MIT. See [LICENSE](./LICENSE).
