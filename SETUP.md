# 🚀 Recruiter Assistant Dashboard - Setup Guide

## Overview

This is a comprehensive **AI-Powered Recruitment Dashboard** for **hrumbles.ai** that connects to your Supabase database with 6 structured tables:

1. **hr_jobs** - Job postings and openings
2. **hr_job_candidates** - Candidate applications and profiles
3. **hr_clients** - Client companies
4. **hr_client_contacts** - Client contact persons
5. **job_statuses** - Status types and pipeline stages
6. **hr_candidate_activity** - Activity logs and history

## ✨ Features

### 📊 Analytics Dashboard
- Real-time KPI cards (Jobs, Candidates, Interviews, etc.)
- Candidate pipeline visualization
- Top candidates by score
- Recent activity feed
- Interactive charts and stats

### 💼 Job Management
- Browse all job postings
- Filter by status (Active/Closed)
- View job details, skills, location
- Track applications per job
- Client and budget information

### 👥 Candidate Management
- Candidate cards with complete profiles
- Filter by status (Screening/Selected/Rejected)
- Overall score visualization
- Resume links and contact info
- Skills tags and experience

### 🤖 AI Assistant (RAG Chatbot)
- Natural language queries
- Smart search across all tables
- Context-aware responses
- Suggested questions
- Conversation history

### 🔍 Global Search
- Search across jobs, candidates, and clients
- Real-time results
- Instant navigation

## 📦 Installation

### Step 1: Install Dependencies

```bash
npm install
```

**Note:** If npm install fails due to network restrictions, install packages individually:

```bash
# Core dependencies (if not already installed)
npm install react react-dom typescript

# These are optional enhancements (install when network allows)
npm install react-router-dom  # For better routing (optional)
npm install recharts          # For advanced charts (optional)
npm install date-fns          # For date formatting (optional)
```

### Step 2: Environment Variables

Create a `.env` file in the project root:

```env
# Supabase Configuration
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI Configuration (for AI Assistant)
REACT_APP_OPENAI_API_KEY=your_openai_api_key
```

**Get these values from:**
- **Supabase**: Project Settings → API
- **OpenAI**: https://platform.openai.com/api-keys

### Step 3: Database Setup

Your Supabase database should already have these tables:
- `hr_jobs`
- `hr_job_candidates`
- `hr_clients`
- `hr_client_contacts`
- `job_statuses`
- `hr_candidate_activity`
- `hr_candidate_job_mapping`
- `hr_job_candidate_reports`

If you need to add additional tables for interviews/feedback (coming soon):

```sql
-- Recruiters Table
CREATE TABLE hr_recruiters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  role TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Interviews Table
CREATE TABLE hr_interviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  candidate_id UUID REFERENCES hr_job_candidates(id),
  job_id UUID REFERENCES hr_jobs(id),
  interview_date TIMESTAMP,
  interview_type TEXT,
  status TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Feedback Table
CREATE TABLE hr_feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  candidate_id UUID REFERENCES hr_job_candidates(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comments TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Step 4: Run the Application

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📱 Using the Dashboard

### Navigation

Use the sidebar to navigate between pages:
- **Dashboard** - Overview and analytics
- **Jobs** - Browse and manage job postings
- **Candidates** - View candidate applications
- **Interviews** - Schedule interviews (coming soon)
- **Clients** - Manage client companies (coming soon)
- **Analytics** - Advanced reports (coming soon)
- **AI Assistant** - Chat with your recruitment data

### AI Assistant (Chatbot)

The AI Assistant uses **Retrieval-Augmented Generation (RAG)** to answer questions about your recruitment data.

**Example Questions:**
- "How many total jobs are posted?"
- "Show me top 10 candidates by score"
- "Find candidate: harshavardhan.6962@gmail.com"
- "Candidates in Bangalore"
- "Show me Dialogflow CX Developer candidates"
- "Which candidates have been selected?"
- "Candidates scoring above 80"

**Smart Features:**
- Email search
- Phone number search
- Skills matching
- Location filtering
- Salary range queries
- Experience filtering
- Status tracking

### Global Search

Use the search bar in the header to search across:
- Job titles and IDs
- Candidate names and emails
- Client names

## 🎨 Customization

### Changing Colors

Edit the CSS files to match your brand:
- `src/components/Sidebar.css` - Sidebar theme
- `src/components/Header.css` - Header styling
- `src/pages/*.css` - Page-specific styles

### Adding New Pages

1. Create a new page component in `src/pages/`
2. Add navigation item in `src/components/Sidebar.tsx`
3. Add route in `src/App.tsx`

Example:

```typescript
// src/pages/NewPage.tsx
export const NewPage: React.FC = () => {
  return <div>My New Page</div>;
};

// src/App.tsx
import { NewPage } from './pages/NewPage';

// Add to renderPage() switch statement
case 'newpage':
  return <NewPage />;
```

## 🐛 Troubleshooting

### Issue: White screen / App not loading

**Solution:**
1. Check browser console for errors
2. Verify `.env` file exists and has correct values
3. Ensure Supabase connection is working:
   ```bash
   npm start
   ```
   Check console for "🔍 Fetching jobs from Supabase..." logs

### Issue: "No candidates found" or "No jobs found"

**Solution:**
- Verify your Supabase tables have data
- Check table names match exactly (case-sensitive)
- Verify RLS (Row Level Security) policies allow reading

### Issue: AI Assistant not responding

**Solution:**
1. Check OpenAI API key is valid
2. Verify you have API credits
3. Check browser console for errors
4. Ensure `REACT_APP_OPENAI_API_KEY` is set correctly

### Issue: Search not working

**Solution:**
- Clear browser cache
- Check network tab for API errors
- Verify Supabase permissions

## 📚 Tech Stack

- **Frontend:** React 19 + TypeScript
- **Backend:** Supabase (PostgreSQL)
- **AI:** OpenAI GPT-4o-mini
- **Styling:** Custom CSS
- **Icons:** Lucide React

## 🔒 Security Notes

1. **Never commit `.env` file** - Already in `.gitignore`
2. **Use environment variables** - Don't hardcode API keys
3. **Enable RLS on Supabase** - Protect your data
4. **Use HTTPS in production** - Secure communications

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Add environment variables in Vercel dashboard.

### Deploy to Netlify

```bash
# Build the app
npm run build

# Deploy the build folder to Netlify
```

## 📝 Next Steps

1. ✅ Dashboard with KPIs - **DONE**
2. ✅ Jobs Management - **DONE**
3. ✅ Candidates Management - **DONE**
4. ✅ AI Assistant (RAG) - **DONE**
5. ⏳ Interview Scheduler - Coming Soon
6. ⏳ Client Management - Coming Soon
7. ⏳ Advanced Analytics - Coming Soon
8. ⏳ Email Notifications - Coming Soon

## 🤝 Support

For issues or questions:
1. Check this setup guide
2. Review browser console errors
3. Check Supabase logs
4. Verify environment variables

## 📄 License

Private - hrumbles.ai © 2025

---

**Built with ❤️ by hrumbles.ai Team**
