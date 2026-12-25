# 05 - Chakra UI Learning Management Dashboard

Northstar Academy is a frontend-only, multi-route learning workspace for managing courses, learners, enrollments, and learning progress. It uses Chakra UI, React Router, and browser-local demo data; no backend or login is required.

**Live demo:** [05-chakra-ui-learning-management-da.vercel.app](https://05-chakra-ui-learning-management-da.vercel.app)

## Features

- Overview dashboard with live course, learner, completion, and lesson metrics.
- Course catalog with search, category/status filters, create/edit/delete, and lesson details.
- Student directory with search/status filters, profiles, course enrollment, and remove/edit actions.
- Learner progress controls; updates recalculate course completion and remain after refresh.
- Reports for learner progress and course performance, with separate CSV exports.
- Local profile and notification preferences, light/dark theme, and demo data reset.
- Fixed desktop sidebar, route-aware active navigation, responsive mobile drawer, and Ashish Ranjan footer link.
- Vercel SPA rewrite for direct multi-route navigation and refresh.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Overview dashboard |
| `/courses` | Search, filter, and manage courses |
| `/courses/:courseId` | Course summary and lesson outline |
| `/students` | Learner directory and enrollment management |
| `/students/:studentId` | Learner profile and progress controls |
| `/reports` | Progress summaries and CSV exports |
| `/settings` | Preferences, theme, and demo data reset |

## Screenshots

### Overview

![Northstar Academy overview dashboard](screenshots/01-overview.png)

### Courses and course details

![Course catalog](screenshots/02-courses.png)

![Create course form](screenshots/03-create-course.png)

![Course details and curriculum](screenshots/04-course-details.png)

### Students and progress

![Student directory](screenshots/05-students.png)

![Student enrollment form](screenshots/06-enroll-student.png)

![Student progress profile](screenshots/07-student-progress.png)

### Reports, settings, and mobile navigation

![Learning reports](screenshots/08-reports.png)

![Workspace settings](screenshots/09-settings.png)

![Mobile navigation drawer](screenshots/10-mobile-menu.png)

## Run locally

```bash
cd projects/05-chakra-ui-learning-management-dashboard
npm install
npm run dev
```

Run checks and refresh screenshots with:

```bash
npm test
npm run lint
npm run build
npm run screenshots
```

The screenshot command uses Playwright Chromium in headless mode. Install its browser once with `npx playwright install chromium` if it is not already available.

## Demo data

Course, student, progress, and preference data are stored in this browser’s local storage. Use **Settings → Reset demo data** to restore the original sample records. CSV exports download the current local records.

## License

MIT. See [LICENSE](LICENSE).
