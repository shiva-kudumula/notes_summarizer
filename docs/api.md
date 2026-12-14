The application uses REST-style API endpoints.

## Authentication

```text
POST /auth/signup
POST /auth/login
GET  /auth/me
```

## Sources

```text
POST   /sources
GET    /sources
GET    /sources/:id
DELETE /sources/:id
```

## Source AI Actions

```text
POST /sources/:id/ask
POST /sources/:id/quiz
POST /sources/:id/assessment
```

## Assessment

```text
POST /sources/:id/assessment/submit
```

## Quiz

```text
POST /quiz/submit
GET  /quiz/history/:sourceId
```

## Activity

```text
GET /sources/:id/activity
```

## Dashboard

```text
GET /dashboard/stats
```

---

## Quiz contract

POST /sources/:id/quiz returns quizId and five questions without answers. POST /quiz/submit accepts quizId, noteId (the source ID) and answers (an object mapping zero-based indexes to option text). The response includes score, total and key. Sessions expire in 15 minutes and can be submitted once. The UI timer is two minutes.
