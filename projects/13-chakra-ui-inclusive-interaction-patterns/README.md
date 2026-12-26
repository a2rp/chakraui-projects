# Kindline - Chakra UI Inclusive Interaction Patterns

Kindline is a frontend-only guide to accessible interactions built with Chakra UI v3. Try keyboard navigation, form validation, focus-managed dialogs, and clear status feedback.

**Live project:** [Open Kindline on Vercel](https://13-chakra-ui-inclusive-interaction.vercel.app)

![Kindline overview](./screenshot.png)

## Routes and patterns

| Route | Demonstrates |
| --- | --- |
| `/` | Overview, pattern guide, and an inclusive interaction checklist |
| `/keyboard-focus` | Skip link, roving tab focus, Chakra menu keyboard behavior, and polite status announcements |
| `/forms` | Chakra Field labels, helper text, required and invalid states, inline errors, and local success feedback |
| `/feedback` | Focus-managed dialog, Escape handling, focus return, informational alerts, and urgent feedback |

The app also includes a responsive navigation disclosure, light and dark themes, visible focus styles, reduced-motion handling, route-change focus management, and a custom not-found page. The sample form stays local and does not send data.

## Screenshots - Light theme

All screenshots use the same light theme. Interaction states include form errors and success, a menu announcement, and the open dialog.

| Overview | Keyboard and focus |
| --- | --- |
| ![Kindline overview](./screenshots/light/01-overview.png) | ![Keyboard and focus patterns](./screenshots/light/02-keyboard-focus.png) |

| Menu status announcement | Accessible form anatomy |
| --- | --- |
| ![Menu status announcement](./screenshots/light/03-menu-announcement.png) | ![Accessible form anatomy](./screenshots/light/accessible-form-anatomy.png) |

| Accessible form validation | Dialog and feedback overview |
| --- | --- |
| ![Accessible form](./screenshots/light/04-accessible-forms.png) | ![Dialog and feedback overview](./screenshots/light/dialog-feedback-overview.png) |

| Form validation errors | Form success state |
| --- | --- |
| ![Form validation errors](./screenshots/light/05-form-errors.png) | ![Form success state](./screenshots/light/06-form-success.png) |

| Dialog and feedback | Confirmation dialog open |
| --- | --- |
| ![Dialog and feedback patterns](./screenshots/light/07-dialog-feedback.png) | ![Confirmation dialog open](./screenshots/light/08-dialog-open.png) |

| Mobile navigation |
| --- |
| ![Mobile navigation](./screenshots/light/09-mobile-navigation.png) |

## Run locally

```bash
npm install
npm run dev
```

Run the production checks before building:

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
