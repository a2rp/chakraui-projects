# 11 - Chakra UI Healthcare Patient Portal and Appointment Manager

Harbor Health is a frontend-only patient portal demo built with React, Chakra UI v3, and React Router. It brings appointment scheduling, fictional care records, and prescription reminders into a responsive multi-route interface.

![Harbor Health overview](./screenshot.png)

## Features

- Schedule, reschedule, and cancel demo appointments with date and time validation.
- Search and filter fictional visit summaries, lab records, and immunizations.
- Review prescription details and save a demo refill request.
- Overview cards that reflect saved appointments and refill requests.
- Responsive desktop and mobile navigation with light and dark themes.
- Browser-local demo state. No account, backend, clinic booking, or pharmacy connection is used.

## Routes

| Route | Page |
| --- | --- |
| `/` | Patient overview and care summary |
| `/appointments` | Schedule, reschedule, cancel, and filter visits |
| `/records` | Search, filter, and inspect health records |
| `/prescriptions` | Review medications and request a demo refill |

## Screenshots

Screenshots show the same pages and key interactions in both themes.

### Light theme

| Overview and appointments | Records and prescriptions |
| --- | --- |
| <img src="./screenshots/light/01-overview.png" alt="Harbor Health overview in light theme" width="440"> | <img src="./screenshots/light/02-appointments.png" alt="Appointment list in light theme" width="440"> |
| <img src="./screenshots/light/03-schedule-appointment.png" alt="Appointment scheduling form in light theme" width="440"> | <img src="./screenshots/light/04-health-records.png" alt="Health records list in light theme" width="440"> |
| <img src="./screenshots/light/05-record-detail.png" alt="Health record details in light theme" width="440"> | <img src="./screenshots/light/06-prescriptions-and-refill.png" alt="Prescriptions and refill options in light theme" width="440"> |
| <img src="./screenshots/light/07-mobile-navigation.png" alt="Mobile navigation in light theme" width="440"> | |

### Dark theme

| Overview and appointments | Records and prescriptions |
| --- | --- |
| <img src="./screenshots/dark/01-overview.png" alt="Harbor Health overview in dark theme" width="440"> | <img src="./screenshots/dark/02-appointments.png" alt="Appointment list in dark theme" width="440"> |
| <img src="./screenshots/dark/03-schedule-appointment.png" alt="Appointment scheduling form in dark theme" width="440"> | <img src="./screenshots/dark/04-health-records.png" alt="Health records list in dark theme" width="440"> |
| <img src="./screenshots/dark/05-record-detail.png" alt="Health record details in dark theme" width="440"> | <img src="./screenshots/dark/06-prescriptions-and-refill.png" alt="Prescriptions and refill options in dark theme" width="440"> |
| <img src="./screenshots/dark/07-mobile-navigation.png" alt="Mobile navigation in dark theme" width="440"> | |

## Run locally

```bash
npm install
npm run dev
```

Check the project with:

```bash
npm run lint
npm run build
```

## Demo data

All sample patient, appointment, record, and medication information is fictional. Appointment changes and refill requests are saved in this browser only. They are not sent to a clinic or pharmacy and are not medical advice.

## License

MIT. See [LICENSE](./LICENSE).
