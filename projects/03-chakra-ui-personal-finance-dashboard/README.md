# 03 - Chakra UI Personal Finance Dashboard

A frontend-only personal finance workspace for reviewing monthly cash flow, organizing transactions, setting category budgets, managing demo accounts, and exploring reports. It is built with React, Vite, Chakra UI, and React Router.

![Northstar Finance dashboard overview](screenshot.png)

**Live demo:** [03-chakra-ui-personal-finance-dashb.vercel.app](https://03-chakra-ui-personal-finance-dashb.vercel.app) - public access, no Vercel login required.

## Features

- Responsive overview with net worth, income, spending, savings, cash-flow chart, category breakdown, recent activity, and budget check-in.
- Searchable and sortable transaction register with income, expense, and transfer filters, plus add, edit, and delete actions.
- Category budgets with spend progress and on-track, near-limit, and over-budget states; budgets can be added, edited, and removed.
- Account cards with balance editing and local demo transfers between checking and savings accounts.
- Reports with 3- and 12-month views, category spending mix, cash-flow chart, summary metrics, and CSV export.
- Settings for display currency, reporting range, pending activity, and helper notes. Currency conversions use fixed illustrative demo rates (INR base: USD 83, EUR 90, GBP 105) and are not live market rates.
- Data and preferences persist in browser localStorage. Reset restores the original demo accounts, transactions, budgets, and preferences.
- Light and dark themes, responsive mobile navigation, keyboard-operable dialogs, and personal logo/footer credit.
- This is a frontend demo: it does not connect to banks, process payments, or send information to a server.

## Routes

| Route | What it contains |
| --- | --- |
| `/` | Finance overview and cash flow |
| `/transactions` | Search, filters, transaction list, and editing |
| `/budgets` | Category budget tracking and management |
| `/accounts` | Account balances and demo transfers |
| `/reports` | Reporting period, spending mix, and CSV export |
| `/settings` | Workspace preferences and demo reset |

## Screenshots

The overview screenshot above is also available as `screenshots/overview.png`. The gallery below includes the routes and important interaction states.

![Transaction register](screenshots/transactions.png)
![Add or edit transaction](screenshots/transaction-form.png)
![Budget tracking](screenshots/budgets.png)
![Edit a category budget](screenshots/budget-form.png)
![Account balances](screenshots/accounts.png)
![Add an account](screenshots/account-form.png)
![Transfer between accounts](screenshots/transfer-form.png)
![Finance reports](screenshots/reports.png)
![Workspace preferences](screenshots/settings.png)
![Demo reset confirmation](screenshots/reset-confirmation.png)
![Dark theme](screenshots/dark-theme.png)
![Mobile navigation drawer](screenshots/mobile-navigation.png)
![Not found route](screenshots/not-found.png)

## Run locally

```bash
cd projects/03-chakra-ui-personal-finance-dashboard
npm install
npm run dev
```

## Validation scripts

```bash
npm test
npm run test:e2e
npm run lint
npm run build
```

## Tech stack

- React 19 and Vite
- Chakra UI 3
- React Router
- Lucide and React Icons
- Node.js built-in test runner
- Playwright for headless browser smoke checks

## Project structure

```text
public/                 Logo and static assets
src/components/         Shared shell and finance UI
src/context/            Browser-persisted finance state
src/data/               Demo records and finance calculations
src/pages/              Overview, transactions, budgets, accounts, reports, settings
tests/                  Finance calculation and formatting tests
screenshots/            Current route and workflow captures
```

## License and author

MIT. Built by [Ashish Ranjan](https://www.ashishranjan.net).
