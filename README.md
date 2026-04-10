# dsa-study-platform
Full‑stack DSA study app with streaks, leaderboards, quizzes, and AI tutor features for coding interview practice.
# DSA Learning Platform

Interactive data structures and algorithms (DSA) learning platform with lessons, quizzes, algorithm visualizations, streaks, leaderboards, and AI-powered REACTO feedback for interview prep.

## Features

- Auth & profile with saved progress and streaks
- DSA modules (Arrays, Trees, Graphs, etc.) with lesson completion tracking
- Multiple-choice quizzes with instant feedback and review
- Algorithm visualizer (e.g., Bubble Sort animation)
- AI chat assistant for DSA questions
- AI REACTO feedback on user-submitted solutions
- Personalized AI-generated study guide based on unfinished topics
- Streak tracking and leaderboard

## Tech Stack

- Frontend: React (or Next.js) + TypeScript (update if different)
- Backend: Node.js + Express
- Database: MongoDB Atlas (Mongoose)
- Auth: JWT-based email/password (MVP)
- AI: Backend integration with chosen LLM API (e.g., OpenAI / Anthropic)

## Project Structure

```bash
.
├── frontend/          # React app (UI, pages, components)
└── backend/           # Node/Express API, MongoDB models
```

(Adjust once the actual folders are created.)

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm or yarn
- MongoDB Atlas account
- AI API key (e.g., OpenAI) stored in `.env` (backend)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # add MONGODB_URI, JWT_SECRET, AI_API_KEY, etc.
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

By default:
- Backend runs on `http://localhost:5000` (update if different)
- Frontend runs on `http://localhost:3000`

## Core APIs (MVP)

- `POST /auth/register` – create user
- `POST /auth/login` – login, returns JWT
- `GET /lessons` – list lessons grouped by module
- `GET /lessons/:id` – get single lesson
- `POST /progress/complete` – mark lesson complete, update streak
- `GET /quizzes/:topic` – get quiz questions for topic
- `POST /quizzes/submit` – submit quiz, update streak
- `POST /ai/chat` – AI DSA Q&A
- `POST /ai/reacto` – AI REACTO feedback
- `POST /ai/study-plan` – AI study guide generator

(Refine these as you implement.)

## Roadmap

- Google OAuth login
- More algorithm visualizations
- Rich progress dashboard and analytics
- Pair programming / mock interview mode

## Contributors

- Krish Shah (@your-handle)
- [Add teammates here]
