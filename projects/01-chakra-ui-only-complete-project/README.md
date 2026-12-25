# Taskflow - Chakra UI Project Workspace

Taskflow is a responsive, frontend-only project and sprint workspace built with React, Vite, React Router, and Chakra UI. It is a learning project for composing Chakra components into a realistic multi-route product interface.

**Live app:** [01-chakra-ui-only-complete-project.vercel.app](https://01-chakra-ui-only-complete-project.vercel.app)

![Taskflow overview dashboard](screenshot.png)

## Features

- Responsive workspace shell with desktop sidebar and mobile navigation.
- Light, dark, and system appearance modes.
- Overview dashboard with project health, sprint progress, assigned work, and activity.
- Project directory with search, status filtering, create, edit, and delete actions.
- Sprint board with drag-and-drop and accessible status selectors.
- Issue register with search, status and priority filters, sorting, and issue creation.
- Issue detail pages with editable status, priority, assignee, due date, and local comments.
- Reports for issue status, priorities, delivery progress, overdue items, and assignee workload.
- CSV export from the reports screen.
- Team member create, edit, remove, and assignment views.
- Workspace name, theme, notification preferences, and demo data reset controls.
- Keyboard-friendly search, help, activity panels, and modal dialogs.
- Changes are stored in browser `localStorage`; no backend or sign-in is required.

## Screenshots

The screenshots below were captured from the local app after the current build.

<details>
<summary>Project directory and project details</summary>

<img src="screenshots/projects.png" alt="Taskflow project directory" width="720" />
<img src="screenshots/project-detail.png" alt="Taskflow project detail" width="720" />

</details>

<details>
<summary>Sprint board and issue workflows</summary>

<img src="screenshots/sprint-board.png" alt="Taskflow sprint board" width="720" />
<img src="screenshots/issues.png" alt="Taskflow issue register" width="720" />
<img src="screenshots/issue-detail.png" alt="Taskflow issue details" width="720" />

</details>

<details>
<summary>Reports, team, and settings</summary>

<img src="screenshots/reports.png" alt="Taskflow reports" width="720" />
<img src="screenshots/team.png" alt="Taskflow team management" width="720" />
<img src="screenshots/settings.png" alt="Taskflow settings" width="720" />

</details>

## Routes

| Route | Screen |
| --- | --- |
| `/` | Overview dashboard |
| `/projects` | Project directory |
| `/projects/:projectId` | Project detail |
| `/projects/:projectId/board` | Sprint board |
| `/issues` | Issue register |
| `/issues/:issueId` | Issue detail |
| `/reports` | Delivery reports |
| `/team` | Team management |
| `/settings` | Workspace settings |

## Run locally

```bash
cd projects/01-chakra-ui-only-complete-project
npm install
npm run dev
```

Create and verify a production build with:

```bash
npm run lint
npm run build
npm run preview
```

## Demo data and privacy

Taskflow runs entirely in the browser. Projects, issues, team members, comments, workspace preferences, and theme settings are saved in local storage on the current browser profile. They are not synced between devices or sent to a server. Use **Settings → Reset demo data** to restore the sample content.

## Technology

- React 19 and Vite
- Chakra UI v3 with Emotion
- React Router
- Lucide icons
- Browser color-mode provider with saved light, dark, and system preferences

## License and author

This project is released under the MIT License. Built by [Ashish Ranjan](https://www.ashishranjan.net).
