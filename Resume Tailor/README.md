# AI-Powered Resume Tailor

A full-stack web application that uses AI to tailor resumes for specific job descriptions.

## 🎯 Features

- **Magic Link Authentication** via Supabase
- **Resume Upload & Analysis** with job description matching
- **AI-Powered Tailoring** using OpenAI GPT-4 via n8n automation
- **Resume History** tracking and management
- **PDF Download** functionality for tailored resumes

## 🚀 Tech Stack

- **Frontend**: Next.js 14 + TypeScript + TailwindCSS
- **Authentication**: Supabase (Magic link)
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas (Mongoose)
- **AI Automation**: n8n + OpenAI GPT-4
- **Deployment**: Vercel

## 📁 Project Structure

```
/
├── /docs               # PRD, wireframes, documentation
├── /api                # Node.js backend
├── /app                # Next.js frontend
├── /ai                 # n8n + AI workflow docs
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Supabase account
- OpenAI API key
- n8n instance

### Environment Variables

Create `.env.local` in the root directory:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# MongoDB
MONGODB_URI=your_mongodb_connection_string

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# n8n
N8N_WEBHOOK_URL=your_n8n_webhook_url
```

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   cd api && npm install
   cd ../app && npm install
   ```
3. Set up environment variables
4. Run the development server:
   ```bash
   npm run dev
   ```

## 📄 API Endpoints

- `POST /api/resume/tailor` - Tailor resume for job description
- `GET /api/resume/history` - Get user's resume history
- `POST /api/auth/login` - Magic link authentication

## 🧠 AI Workflow

The n8n automation:
1. Receives webhook from backend
2. Processes resume + job description
3. Uses OpenAI GPT-4 for optimization
4. Returns tailored resume

## 🚀 Deployment

- Frontend: Deploy to Vercel
- Backend: Deploy to Vercel Functions
- Database: MongoDB Atlas
- CI/CD: GitHub Actions

## 📝 License

MIT License 