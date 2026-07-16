# RI Backend — Capstone Project

Backend API for **RI**, Riwi's autonomous-learning companion PWA. Built with
**Node.js + Express + MongoDB (Mongoose)**, structured to map 1:1 with the
Sprint 1 Product Backlog and Azure DevOps Tasks.

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Mocked Moodle integration (see note below)

## Folder Structure
```
ri-backend/
├── src/
│   ├── server.js              # Entry point
│   ├── app.js                 # Express app, middleware, route mounting
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/                # Mongoose schemas
│   │   ├── User.js
│   │   ├── Question.js
│   │   ├── Challenge.js
│   │   ├── ChallengeAttempt.js
│   │   └── PointsTransaction.js
│   ├── middleware/
│   │   ├── auth.js            # JWT protect middleware
│   │   ├── role.js            # Role-based access (authorize)
│   │   └── errorHandler.js
│   ├── services/               # Business logic, reusable across controllers
│   │   ├── moodleService.js    # MOCK Moodle auth (see note below)
│   │   ├── authService.js
│   │   ├── levelService.js
│   │   ├── pointsService.js
│   │   ├── challengeGeneratorService.js
│   │   └── reportService.js
│   ├── controllers/            # Request/response handlers
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── questionController.js
│   │   ├── challengeController.js
│   │   └── reportController.js
│   ├── routes/                 # Express routers
│   │   ├── index.js
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── questionRoutes.js
│   │   ├── challengeRoutes.js
│   │   └── reportRoutes.js
│   ├── seeds/
│   │   └── seedQuestions.js    # Populates the initial question bank (US-06)
│   └── utils/
│       └── asyncHandler.js
├── package.json
├── .env.example
└── .gitignore
```

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Copy the env file and fill in your values:
   ```
   cp .env.example .env
   ```
   - `MONGO_URI`: local MongoDB (`mongodb://localhost:27017/ri_dev`) or a free
     MongoDB Atlas cluster connection string.
   - `JWT_SECRET`: any long random string.
3. Seed the question bank (25 sample questions across the 5 Riwi modules):
   ```
   npm run seed
   ```
4. Run the server:
   ```
   npm run dev
   ```
   Server runs on `http://localhost:4000` by default.

## Mocked Moodle Integration (important)

`src/services/moodleService.js` simulates Moodle login with 3 in-memory demo
users, because real Moodle API/SSO access was not available during Sprint 1.
Demo credentials:

| Email | Password | Role |
|---|---|---|
| karen.ortiz@riwi.io | demo1234 | tl |
| carlos.molina@riwi.io | demo1234 | coder |
| gianna.solano@riwi.io | demo1234 | coder |

When real Moodle API credentials are available, replace only the body of
`verifyMoodleCredentials()` — the rest of the app (JWT, roles, DB records)
does not need to change.

## API Endpoints ↔ User Stories

| Method & Path | User Story | Role required |
|---|---|---|
| `GET /api/health` | US-01 Access RI from Moodle (reachability check) | Public |
| `POST /api/auth/login` | US-02 Login with Moodle credentials | Public |
| `GET /api/auth/me` | US-02 / US-03 Session check + role | Authenticated |
| `GET /api/users/me/progress` | US-05 Level and progress bar | Authenticated |
| `POST /api/users/me/onboarding-complete` | US-12 Onboarding screen | Authenticated |
| `POST /api/questions` | US-06 Add question to bank | TL |
| `GET /api/questions` | US-06 Search/filter question bank | TL |
| `POST /api/challenges/generate` | US-07 Auto-generate challenge | TL |
| `GET /api/challenges/:id/preview` | US-07 Preview before publishing | TL |
| `PATCH /api/challenges/:id/publish` | US-07 Publish challenge | TL |
| `GET /api/challenges/:id` | US-08 Fetch challenge to answer | Coder |
| `POST /api/challenges/:id/submit` | US-08 Submit answers (awards points via US-04, builds report via US-09) | Coder |
| `GET /api/reports/attempt/:attemptId` | US-09 Individual performance report | TL |
| `GET /api/reports/me/history` | US-10 Personal performance history | Coder |

## Example Flow (end-to-end demo)

```bash
# 1. Login as TL
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"karen.ortiz@riwi.io","password":"demo1234"}'
# -> copy the returned token

# 2. Generate a challenge (TL)
curl -X POST http://localhost:4000/api/challenges/generate \
  -H "Authorization: Bearer <TL_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"module":"JavaScript","difficulty":"easy","questionCount":3}'
# -> copy the returned challenge._id

# 3. Publish it
curl -X PATCH http://localhost:4000/api/challenges/<CHALLENGE_ID>/publish \
  -H "Authorization: Bearer <TL_TOKEN>"

# 4. Login as Coder
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"carlos.molina@riwi.io","password":"demo1234"}'

# 5. Fetch and answer the challenge (Coder)
curl http://localhost:4000/api/challenges/<CHALLENGE_ID> \
  -H "Authorization: Bearer <CODER_TOKEN>"

curl -X POST http://localhost:4000/api/challenges/<CHALLENGE_ID>/submit \
  -H "Authorization: Bearer <CODER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"answers":[{"questionId":"<Q_ID>","selectedOptionIndex":1}],"timeTakenSeconds":45}'
# -> returns points awarded, updated level, and the individual report
```

## Linking Commits to Azure DevOps

When committing work for a Task, reference its ID so Azure Boards links the
commit automatically:
```
git commit -m "AB#101 Implement Moodle access route health check"
```
