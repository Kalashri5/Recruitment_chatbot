# Quick Start Guide

## Connect Your Supabase Database in 3 Steps

### Step 1: Get Your Supabase Credentials

1. Go to https://supabase.com/dashboard
2. Open your project (the one with hrumbles.ai data)
3. Go to **Settings** > **API**
4. Copy:
   - **Project URL**
   - **anon public** key

### Step 2: Add Credentials to .env File

Open `.env` file and paste your credentials:

```env
REACT_APP_SUPABASE_URL=https://kbpeyfietrwlhwcwqhjw.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_anon_key_here
```

### Step 3: Run the App

```bash
npm install
npm start
```

That's it! Your website will now display data from your existing Supabase database.

## What You'll See

The sample website will show:
- Jobs from `hr_jobs` table
- Candidates from `hr_job_candidates` table
- Clients from `hr_clients` table
- Interactive AI chatbot to query your data

## Example Queries for the Chatbot

Try asking:
- "Show me all candidates"
- "Find candidates with Dialogflow skills"
- "List all jobs"
- "Show candidates with score above 80"
- "Find candidates in Bangalore"

---

For detailed setup instructions, see [SETUP.md](./SETUP.md)
