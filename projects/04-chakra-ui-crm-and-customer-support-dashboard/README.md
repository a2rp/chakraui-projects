# Chakra UI CRM and Customer Support Dashboard

A responsive, multi-route customer operations dashboard built with React, Chakra UI v3, and React Router. This is a frontend-only demo: customer and ticket changes are saved in the current browser with `localStorage`; no backend or account is required.

**Repository:** [a2rp/chakraui-projects](https://github.com/a2rp/chakraui-projects/tree/main/projects/04-chakra-ui-crm-and-customer-support-dashboard)  
**Live demo:** [04-chakra-ui-crm-and-customer-suppo.vercel.app](https://04-chakra-ui-crm-and-customer-suppo.vercel.app)

## Screenshots

### Overview

![Northstar Support overview dashboard](./screenshots/01-overview.png)

### Customer directory

![Customer search, filters, and customer list](./screenshots/02-customers.png)

### Customer details

![Customer profile, account value, and support history](./screenshots/03-customer-details.png)

### Support ticket queue

![Support ticket queue with status, priority, and assignee filters](./screenshots/04-tickets.png)

### Ticket details

![Ticket detail and status update controls](./screenshots/05-ticket-details.png)

### Reports

![Customer value and support status reports](./screenshots/06-reports.png)

### Settings

![Workspace preferences and demo data reset](./screenshots/07-settings.png)

### Mobile navigation

![Responsive mobile navigation drawer](./screenshots/08-mobile-navigation.png)

## Features

- Dashboard overview with customer, account health, ticket, and value metrics, plus recent activity and a support queue.
- Customer directory with search, status filters, add, edit, delete, and customer profile details.
- Ticket queue with subject/customer search and status, priority, and assignee filters.
- Ticket create, detail, assignment, priority and status updates, and delete workflows.
- Reports for customer value by plan and ticket status, with a downloadable CSV export.
- Light/dark theme preference, confirmed demo-data reset, fixed desktop sidebar, and small-screen navigation drawer.
- Local browser persistence, responsive layouts, keyboard dismissal for overlays, and empty states.

## Routes

| Route | Page |
| --- | --- |
| `/` | Overview |
| `/customers` | Customer directory |
| `/customers/:customerId` | Customer profile and support history |
| `/tickets` | Searchable support queue |
| `/tickets/:ticketId` | Ticket details and workflow controls |
| `/reports` | Customer and support reports |
| `/settings` | Workspace settings and demo reset |

## Run locally

```bash
cd projects/04-chakra-ui-crm-and-customer-support-dashboard
npm install
npm run dev
```

Create a production bundle with `npm run build`; `npm run preview` serves that bundle locally.

## Verification

```bash
npm run lint
npm test
npm run build
```

For browser smoke tests, start the app at `http://127.0.0.1:4173` in one terminal, then run `npm run test:e2e` in another. Playwright checks customer creation and persistence, ticket creation and status updates, CSV download, and mobile navigation.

Refresh the screenshots from the same local server with `npm run screenshots`. The capture script writes the PNGs into `screenshots/` using headless Chromium.

## Demo data

The app starts with sample Northstar customers and support tickets. Changes are isolated to the browser running the demo. Use **Settings → Reset demo data** to restore the original sample records. This project does not connect to a server or store customer data remotely.

## Credits

Built by [Ashish Ranjan](https://www.ashishranjan.net).
