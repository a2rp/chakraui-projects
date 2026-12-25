# 08 - Multi-Step SaaS Onboarding and Checkout Wizard

Northstar Workspace is a frontend-only Chakra UI v3 onboarding wizard. It guides a new team through account details, workspace setup, plan selection, and a demo checkout in one route.

**Deployed URL (Vercel protection is currently enabled):** [08-multi-step-saas-onboarding-and-c.vercel.app](https://08-multi-step-saas-onboarding-and-c.vercel.app)

![Northstar onboarding account step](screenshot.png)

## Wizard flow

1. **Your account** - enter a name, work email, password, and role.
2. **Workspace** - choose a workspace name, address, and team size.
3. **Plan and payment** - compare Starter, Growth, and Scale plans, switch between monthly and annual billing, and select a clearly marked demo card.
4. **Review** - edit earlier details, check the amount due, accept the demo confirmation, and finish setup.

## Features

- Single-page, four-step flow with progress, back navigation, and step editing from the review.
- Field validation for account details, email, password, workspace name, URL slug, and final confirmation.
- Workspace URL suggestion from the workspace name, with manual editing.
- Plan cards with monthly and annual pricing and a live order total.
- Demo-only checkout. The app does not collect real card details or create an account.
- Draft and current step persist in local storage. The password is never saved.
- Responsive desktop and mobile layouts, keyboard focus styles, and reduced-motion support.
- Uses the supplied logo and includes a footer credit to Ashish Ranjan.

## Screenshots

### Account setup

![Account setup](screenshots/01-account-setup.png)

### Workspace setup

![Workspace setup](screenshots/02-workspace-setup.png)

### Plan and demo payment

![Plan and payment selection](screenshots/03-plan-and-payment.png)

### Review and checkout

![Review and checkout](screenshots/04-review-and-checkout.png)

### Setup confirmation

![Setup complete](screenshots/05-setup-complete.png)

### Mobile layout

![Mobile account setup](screenshots/06-mobile-account-setup.png)

## Run locally

```bash
cd projects/08-multi-step-saas-onboarding-and-checkout-wizard
npm install
npm run dev
```

Run the project checks with:

```bash
npm run lint
npm run build
```

## Stack

- React 19 and Vite
- Chakra UI v3
- Lucide icons

This project has no backend. Form state stays in the browser, and checkout is simulated.
