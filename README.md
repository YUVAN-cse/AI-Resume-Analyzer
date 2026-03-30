# 🧠 AI Resume Analyser

An intelligent full-stack application that analyses your resume against a job description, generates tailored interview questions, identifies skill gaps, and produces a polished ATS-friendly resume PDF — all powered by Google Gemini AI.

---

## ✨ Features

- **Resume Analysis** — Upload your resume (PDF) and get an AI-generated match score against a job description
- **Technical & Behavioral Questions** — Receive curated interview questions with model answers and interviewer intentions
- **Skill Gap Detection** — Identifies missing skills with severity ratings (Low / Medium / High)
- **7-Day Preparation Plan** — Day-by-day study plan tailored to the role
- **AI Resume PDF Generator** — Generates a professional, ATS-optimised resume PDF from your existing resume + job context
- **Secure Auth** — JWT-based authentication with protected routes

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| AI | Google Gemini 2.5 Flash |
| PDF Generation | Puppeteer |
| File Uploads | Multer (in-memory) |
| PDF Parsing | pdf-parse |
| Validation | Zod |
| Auth | JWT + Cookie Parser |

---

## 📁 Project Structure

```
├── controllers/
│   ├── auth.controller.js          # Register, Login, Logout, GetMe
│   └── interview.controller.js     # Report generation, retrieval, PDF export
│
├── routes/
│   ├── auth.route.js               # /api/auth/*
│   └── interview.route.js          # /api/interview/*
│
├── services/
│   └── ai.service.js               # Gemini AI integration + Puppeteer PDF
│
├── models/
│   └── interviewReport.model.js    # MongoDB schema for interview reports
│
├── middlewares/
│   ├── auth.middleware.js          # JWT verification
│   └── file.middleware.js          # Multer config (3MB limit, memory storage)
│
└── app.js                          # Express app setup
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Google Gemini API key

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/ai-resume-analyser.git
cd ai-resume-analyser

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

### Run the Server

```bash
# Development
npm run dev

# Production
npm start
```

The server will start at `http://localhost:3000`.

---

## 📡 API Reference

### Auth Routes — `/api/auth`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/register` | Register a new user | ❌ |
| POST | `/login` | Login and receive JWT cookie | ❌ |
| POST | `/logout` | Clear auth cookie | ❌ |
| GET | `/get-me` | Get current user profile | ✅ |

### Interview Routes — `/api/interview`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/` | Generate interview report (upload resume PDF) | ✅ |
| GET | `/` | Get all reports (titles & scores only) | ✅ |
| GET | `/report/:interviewId` | Get full report by ID | ✅ |
| POST | `/resume/pdf/:interviewReportId` | Generate and download resume PDF | ✅ |

#### `POST /api/interview` — Generate Report

**Content-Type:** `multipart/form-data`

| Field | Type | Description |
|---|---|---|
| `resume` | File (PDF) | Resume file, max 3MB |
| `selfDescription` | String | A short personal summary |
| `jobDescription` | String | Target job description |

**Response:**
```json
{
  "message": "Interview report generated successfully",
  "report": {
    "matchScore": 92,
    "title": "Full Stack Developer at Acme Corp",
    "technicalQuestions": [...],
    "behavioralQuestions": [...],
    "skillGaps": [...],
    "preparationPlans": [...]
  }
}
```

---

## 🤖 AI Report Schema

The AI generates and validates the following structure using **Zod**:

```js
{
  matchScore: number,          // 0–100
  title: string,               // Report title
  technicalQuestions: [
    { question, answer, intention }   // x3
  ],
  behavioralQuestions: [
    { question, answer, intention }   // x2
  ],
  skillGaps: [
    { skill, severity: "Low" | "Medium" | "High" }   // x2
  ],
  preparationPlans: [
    { day: number, focus: string, tasks: string[] }  // x3 days
  ]
}
```

---

## 🔐 Authentication Flow

The app uses **JWT-based authentication** with tokens stored in HTTP-only cookies.

### Register
`POST /api/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "yourpassword"
}
```

### Login
`POST /api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "yourpassword"
}
```
On success, a signed JWT is set as an HTTP-only cookie. All subsequent protected requests are authenticated via this cookie — no manual token handling needed on the client.

### Logout
`POST /api/auth/logout` — Clears the auth cookie.

### Get Current User
`GET /api/auth/get-me` *(requires auth)* — Returns the logged-in user's profile.

### `authUser` Middleware
Every protected route passes through `authUser`, which:
1. Reads the JWT from the cookie
2. Verifies and decodes it
3. Attaches `req.user` for downstream controllers to use

---

## 🔒 Security

- Passwords are hashed before storage
- JWT tokens are stored in HTTP-only cookies
- All interview routes require a valid JWT via the `authUser` middleware
- Users can only access their own reports (ownership checks enforced)
- File uploads are capped at **3MB** and processed in-memory (never written to disk)

---

## ⚠️ Known Limitations

- Only **PDF** resumes are supported for upload
- Resume PDF generation uses `gemini-3-flash-preview` — ensure this model is available on your API key
- Puppeteer requires a compatible Chromium environment; configure `--no-sandbox` for containerised deployments

---

## 📄 License

MIT
