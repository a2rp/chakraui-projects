# Prism - Chakra UI Advanced Interaction Lab

Prism is a frontend-only, multi-route lab for exploring advanced Chakra UI v3 components through working interactions. It focuses on inputs, collections, and controls that are useful building blocks for real interfaces.

![Prism overview](./screenshot.png)

**Live deployment:** [Open Prism on Vercel](https://12-prism-chakra-ui-advanced-interac.vercel.app)

## Routes and demos

| Route | Chakra UI demos |
| --- | --- |
| `/` | Overview of the three component labs and their learning goals |
| `/inputs` | DatePicker range, ColorPicker with preset swatches, controlled add/remove TagsInput, and local FileUpload |
| `/collections` | Searchable Combobox, multi-select Listbox, and expandable multi-select TreeView |
| `/controls` | RatingGroup, SegmentGroup, one-time-code PinInput, and bounded NumberInput |

The demos use Chakra UI v3 compound components and controlled React state. The app includes responsive navigation, light and dark themes, keyboard-friendly interactions, loading and not-found states, and reduced-motion support. File selection stays in the browser; there is no backend or upload service.

## Screenshots - Light theme

All function screenshots below use the same light theme so the demos are easy to compare.

| Overview | Inputs: DatePicker, ColorPicker, TagsInput, FileUpload |
| --- | --- |
| ![Prism overview](./screenshots/light/01-overview.png) | ![Input demos](./screenshots/light/02-inputs.png) |

| Collections: Combobox, Listbox, TreeView | Controls: RatingGroup, SegmentGroup, PinInput, NumberInput |
| --- | --- |
| ![Collection demos](./screenshots/light/03-collections.png) | ![Control demos](./screenshots/light/04-controls.png) |

| Responsive mobile navigation |
| --- |
| ![Mobile navigation](./screenshots/light/05-mobile-navigation.png) |

## Run locally

```bash
npm install
npm run dev
```

Check the app before a production build:

```bash
npm run lint
npm run build
```

## Stack

- React and Vite
- Chakra UI v3 and Emotion
- React Router
- React Icons
- `@internationalized/date` for calendar values

## License

MIT. See [LICENSE](./LICENSE).


\n
