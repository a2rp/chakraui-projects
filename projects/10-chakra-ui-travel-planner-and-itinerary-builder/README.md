# 10 - Chakra UI Travel Planner and Itinerary Builder

Northstar Atlas is a frontend-only travel planner built with React, Chakra UI v3, and React Router. Create trips, plan activities by day, and keep a packing checklist for each destination. Demo changes are saved in the current browser.

**Live site:** [Northstar Atlas](https://10-chakra-ui-travel-planner-and-iti.vercel.app) (Vercel Authentication is enabled, so visitors may be asked to sign in.)

![Northstar Atlas trips overview](./screenshot.png)

## Features

- Create, edit, and delete trips with a destination, travel dates, and a note.
- Browse trip dates, saved plans, and packing progress from the My Trips overview.
- Add, edit, and delete itinerary plans with a day, time, and place.
- Add packing items, mark them packed, and remove them.
- Responsive navigation and layouts with light and dark themes.
- Browser-local demo data. No backend, account, or login is required.

## Routes

| Route | Page |
| --- | --- |
| `/` | My Trips overview |
| `/trips/new` | Create a trip |
| `/trips/:tripId` | Trip details and packing checklist |
| `/trips/:tripId/itinerary` | Day-by-day itinerary |

## Screenshots

The primary preview and screenshots below show the dark theme.

### Create a trip

![Create a trip form](./screenshots/01-create-trip.png)

### Trip details and packing checklist

![Trip overview and packing list](./screenshots/02-trip-details-and-packing.png)

### Day-by-day itinerary

![Daily activity planning](./screenshots/03-day-by-day-itinerary.png)

### Mobile navigation

![Mobile navigation and trip overview](./screenshots/04-mobile-navigation.png)

## Light theme screenshots

These screenshots cover the overview, trip creation and editing, trip details and packing, itinerary planning and editing, and mobile navigation.

| Overview and trip setup | Trip details and planning |
| --- | --- |
| <img src="./screenshots/light/01-my-trips-overview.png" alt="My trips overview in light theme" width="440"> | <img src="./screenshots/light/02-create-trip.png" alt="Create trip form in light theme" width="440"> |
| <img src="./screenshots/light/03-edit-trip.png" alt="Edit trip form in light theme" width="440"> | <img src="./screenshots/light/04-trip-details-and-packing.png" alt="Trip details and packing list in light theme" width="440"> |
| <img src="./screenshots/light/05-day-by-day-itinerary.png" alt="Day-by-day itinerary in light theme" width="440"> | <img src="./screenshots/light/06-edit-itinerary-plan.png" alt="Edit itinerary plan in light theme" width="440"> |
| <img src="./screenshots/light/07-mobile-navigation.png" alt="Mobile navigation in light theme" width="440"> | |

## Run locally

```bash
npm install
npm run dev
```

Validate the app with:

```bash
npm run lint
npm run build
```

## Demo data

Two example trips are included on first visit. New trips, itinerary plans, packing items, and theme preference are saved with `localStorage` in the current browser. Clearing this site's browser storage resets the demo.

## License

MIT. See [LICENSE](./LICENSE).
