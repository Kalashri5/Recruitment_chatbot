# Setup Instructions - Recruitment Chatbot

This guide will help you connect your existing Supabase database to this sample recruitment website.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account with existing database
- (Optional) OpenAI API key for AI chatbot features

## Database Tables Required

Your Supabase database should have these tables:
- `hr_jobs` - Job listings
- `hr_job_candidates` - Candidate applications
- `hr_clients` - Client companies
- `hr_client_contacts` - Client contact persons
- `job_statuses` - Application status tracking

## Step-by-Step Setup

### 1. Get Your Supabase Credentials

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click on **Settings** (gear icon in sidebar)
4. Click on **API** in the settings menu
5. Copy the following:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public** key (starts with `eyJhbGc...`)

### 2. Configure Environment Variables

1. Open the `.env` file in the root directory
2. Replace the placeholder values:

```env
REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGc...your-actual-key
```

**IMPORTANT:** Never commit the `.env` file to Git (it's already in `.gitignore`)

### 3. (Optional) Add OpenAI API Key

If you want to use the AI chatbot features:

1. Get an API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add it to `.env`:

```env
REACT_APP_OPENAI_API_KEY=sk-your-openai-key
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the Application

```bash
npm start
```

The app will open at `http://localhost:3000`

## Features

This sample website includes:

- **Dashboard View** - Display jobs from your Supabase database
- **AI Chatbot** - Chat interface to query recruitment data
  - Search candidates by email, phone, skills, experience
  - Filter by status, location, salary expectations
  - View client and job information
  - AI-powered job description matching
- **Real-time Data** - Connects directly to your existing Supabase tables

## Troubleshooting

### Connection Error
- Verify your Supabase URL and anon key are correct
- Check that your Supabase project is active
- Ensure the tables exist in your database

### No Data Displayed
- Verify data exists in your tables
- Check browser console for errors (F12 → Console)
- Ensure RLS (Row Level Security) policies allow public read access or are disabled for testing

### OpenAI API Errors
- Verify your OpenAI API key is valid
- Check you have sufficient credits in your OpenAI account

## Database Schema

The application expects the following table structures:

### hr_jobs
```sql
- id (uuid, primary key)
- job_id (text)
- title (text)
- department (text)
- location (text[])
- skills (text[])
- status (text)
- budget (numeric)
- ... (other fields as per your schema)
```

### hr_job_candidates
```sql
- id (uuid, primary key)
- job_id (uuid, foreign key)
- name (text)
- email (text)
- phone (text)
- skills (jsonb or text[])
- experience (text)
- overall_score (numeric)
- status (text)
- ... (other fields as per your schema)
```

## Support

If you encounter issues:
1. Check the browser console for errors
2. Verify your Supabase credentials
3. Ensure your database tables match the expected schema

---

**Note:** This is a sample/test application. For production use, implement proper authentication, authorization, and security measures.
