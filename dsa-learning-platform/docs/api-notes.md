# API Documentation

## Authentication

### Register
```
POST /api/auth/register
Body: { name, email, password }
Response: { token, user }
```

### Login
```
POST /api/auth/login
Body: { email, password }
Response: { token, user }
```

### Logout
```
POST /api/auth/logout
Headers: Authorization: Bearer <token>
Response: { message }
```

## Users

### Get Profile
```
GET /api/users/profile
Headers: Authorization: Bearer <token>
Response: { user object }
```

### Update Profile
```
PUT /api/users/profile
Headers: Authorization: Bearer <token>
Body: { name, email }
Response: { user object }
```

## Lessons

### Get Modules
```
GET /api/lessons/modules
Headers: Authorization: Bearer <token>
Response: [{ name, lessons: [], totalLessons, completedLessons }]
```

### Get Lesson by ID
```
GET /api/lessons/:id
Headers: Authorization: Bearer <token>
Response: { lesson object with progress, previousLesson, nextLesson }
```

### Mark Lesson Complete
```
POST /api/lessons/:id/complete
Headers: Authorization: Bearer <token>
Response: { message, points }
```

## Quiz

### Get Quiz
```
GET /api/quiz/:id
Headers: Authorization: Bearer <token>
Response: { quiz object with bestScore }
```

### Submit Quiz
```
POST /api/quiz/:id/submit
Headers: Authorization: Bearer <token>
Body: { answers: { questionId: selectedOptionId } }
Response: { score, passed, points }
```

## Leaderboard

### Get Leaderboard
```
GET /api/leaderboard
Headers: Authorization: Bearer <token>
Response: [{ _id, name, points, streak, rank }]
```

## AI Features

### Ask Question
```
POST /api/ai/ask
Headers: Authorization: Bearer <token>
Body: { question, context }
Response: { answer }
```

### Explain Topic
```
POST /api/ai/explain
Headers: Authorization: Bearer <token>
Body: { topic }
Response: { explanation }
```

### Review Code
```
POST /api/ai/review
Headers: Authorization: Bearer <token>
Body: { code, language }
Response: { review }
```
