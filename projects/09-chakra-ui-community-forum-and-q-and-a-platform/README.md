# 09 - Chakra UI Community Forum and Q&A Platform

Northstar Commons is a frontend-only, multi-route community forum built with React, Chakra UI v3, and React Router. Visitors can browse questions, filter topics, share answers, vote, and view member activity. Demo changes are saved in the current browser.

**Deployed URL:** [09-chakra-ui-community-forum-and-q.vercel.app](https://09-chakra-ui-community-forum-and-q.vercel.app)

![Northstar Commons community questions](./screenshot.png)

## Features

- Search questions and filter by topic.
- Sort the feed by newest, top voted, or unanswered.
- Submit questions with title and details validation, a topic, and optional tags.
- Open question pages, add answers, and upvote questions or answers.
- Browse member profiles with their questions, answers, and vote totals.
- Responsive navigation, light and dark themes, and browser-local persistence.
- No backend, account, or login is required.

## Routes

| Route | Page |
| --- | --- |
| `/` | Community feed, search, filters, and sorting |
| `/ask` | New question form |
| `/questions/:questionId` | Question details and answers |
| `/members/:memberId` | Member profile and activity |

## Screenshots

All screenshots below use the same dark theme.

### Search and topic filters

![Search, topic filtering, and the clear-search control](./screenshots/05-search-filter-and-clear.png)

### Question sorting

![Questions sorted by votes](./screenshots/06-sorted-questions.png)

### Question detail

![Question detail and answers](./screenshots/01-question-detail.png)

### Ask a question

![Validated question form](./screenshots/02-ask-question.png)

### Member profile

![Community member profile](./screenshots/03-member-profile.png)

### Mobile navigation

![Mobile navigation menu](./screenshots/04-mobile-navigation.png)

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

Seed questions and members are included for the first visit. New questions, answers, and votes are saved with `localStorage` in the current browser. Clearing this site's browser storage resets the demo.

## License

MIT. See [LICENSE](./LICENSE).
