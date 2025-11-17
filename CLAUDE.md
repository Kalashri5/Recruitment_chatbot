# CLAUDE.md - AI Assistant Guide for Recruitment Chatbot

## Project Overview

**Project Name:** hrumbles.ai Recruitment Chatbot
**Type:** React + TypeScript Web Application
**Purpose:** AI-powered recruitment assistant that helps HR professionals query and analyze candidate data, jobs, and client information through natural language conversations.

**Key Features:**
- Natural language querying of recruitment database
- Candidate search by email, phone, skills, location, salary, and experience
- Job Description to Candidate matching using AI
- Real-time statistics and analytics
- Conversational interface with context awareness
- Smart caching for improved performance

## Tech Stack

### Frontend
- **React 19.2.0** with TypeScript 4.9.5
- **Create React App 5.0.1** (CRA) for build tooling
- **Lucide React** for icons
- CSS modules for styling

### Backend & Services
- **Supabase** - PostgreSQL database with real-time capabilities
- **OpenAI GPT-4o-mini** - AI-powered natural language processing
- **@supabase/supabase-js 2.81.1** - Database client

### Development Tools
- **Testing Library** (@testing-library/react, @testing-library/jest-dom)
- **TypeScript** with strict mode enabled
- **ESLint** with react-app configuration

## Project Structure

```
/Recruitment_chatbot
├── public/                 # Static assets
│   ├── index.html         # Main HTML template
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/        # React components
│   │   ├── RecruitmentChatbot.tsx    # Main chatbot component
│   │   └── RecruitmentChatbot.css    # Chatbot styles
│   ├── services/          # Business logic & API calls
│   │   └── chatService.ts            # Core chat & search logic
│   ├── lib/               # External service clients
│   │   ├── supabaseClient.ts         # Standard Supabase client
│   │   └── supabaseChatbot.ts        # Service role Supabase client
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts                  # Shared types (Job, Candidate, Message)
│   ├── App.tsx            # Root application component
│   ├── App.css            # Global app styles
│   ├── index.tsx          # Application entry point
│   └── index.css          # Global CSS reset & base styles
├── package.json           # Dependencies & scripts
├── tsconfig.json          # TypeScript configuration
└── README.md             # CRA default documentation
```

## Key Components & Files

### 1. App.tsx (src/App.tsx:1-72)
- **Purpose:** Root component, loads jobs and renders chatbot
- **Key Functions:**
  - `fetchJobs()` - Loads all jobs from Supabase on mount
  - Displays loading state with spinner
  - Shows "No Jobs" message if database is empty
- **Important:** Always checks for jobs before rendering chatbot

### 2. RecruitmentChatbot.tsx (src/components/RecruitmentChatbot.tsx:1-241)
- **Purpose:** Main chatbot interface with conversation management
- **Key Features:**
  - Message history management with auto-scroll
  - Suggested questions UI
  - Clear chat functionality
  - Conversation history tracking (last 6 messages sent to AI)
  - Basic markdown formatting (bold, line breaks)
- **Props:**
  - `jobId: string` - Currently set to "all"
  - `jobTitle: string` - Display title for the job
- **State Management:**
  - `messages` - Array of Message objects
  - `input` - Current user input
  - `loading` - Request in progress flag
  - `showSuggestions` - Toggle for suggested questions panel

### 3. chatService.ts (src/services/chatService.ts:1-528)
- **Purpose:** Core business logic for AI chat and database queries
- **Critical Functions:**

#### Statistics & Metrics
- `getStats()` - Returns comprehensive database statistics (counts, averages, pipeline status)

#### Pattern Extraction Helpers
- `extractEmail(query)` - Regex-based email detection
- `extractPhone(query)` - Indian phone number detection
- `extractExperience(query)` - Parse experience filters (above/below X years)
- `extractSalary(query)` - Salary range detection (LPA format)
- `extractScore(query)` - Score-based filtering
- `extractSkill(query)` - Skill keyword matching

#### Smart Search (src/services/chatService.ts:118-311)
- **Purpose:** Multi-pattern database search with 13+ detection strategies
- **Search Patterns:**
  1. Email search
  2. Phone search
  3. Experience filtering
  4. Score filtering
  5. Salary filtering
  6. Skill search
  7. Date queries
  8. Status filtering (screening, selected, rejected, interview)
  9. Location search
  10. Client search
  11. Job search
  12. Status types
  13. Comprehensive keyword search (fallback)

#### JD Matching Feature (src/services/chatService.ts:314-403)
- `getRankedCandidatesFromJD(jobDescription)` - **AI-powered JD to candidate matching**
- **Process:**
  1. Extract criteria from JD using AI (skills, experience, location)
  2. Query candidates from database
  3. Rank candidates using AI with detailed justification
- **Trigger:** Detects long messages (>250 chars) with keywords: responsibilities/skills/experience

#### Main Chat Function (src/services/chatService.ts:406-511)
- `sendMessage(message, jobId, conversationHistory)` - **Main entry point**
- **Flow:**
  1. Check if message is a JD → route to JD matching
  2. Check response cache (10min TTL)
  3. Get database statistics
  4. Run smart search
  5. Build context with stats + search results
  6. Send to OpenAI with conversation history (last 6 messages)
  7. Cache and return response
- **Important:** Uses GPT-4o-mini with 800 max tokens, 0.5 temperature

### 4. Type Definitions (src/types/index.ts:1-130)

#### Job Interface
- Comprehensive job fields including budget, skills, location, status, client details
- **Note:** Uses arrays for `location` and `skills`

#### Candidate Interface
- 100+ fields covering personal info, scores, status, interview details, resume data
- **Key Fields:**
  - `overall_score`, `skills_score`, `work_experience_score`, etc.
  - `interview_result` - "selected" | "rejected"
  - `status` - "Screening" and other statuses
  - `expected_salary`, `current_salary`

#### Message Interface
- Simple chat message structure: role, content, timestamp

## Database Schema (Supabase Tables)

Based on code analysis, the following tables are used:

### hr_jobs
- Job postings with all metadata
- Fields: job_title, status, location[], skills[], budget, posted_date, client_details, etc.

### hr_job_candidates
- Candidate applications with comprehensive data
- Fields: name, email, phone, experience, skills, overall_score, status, interview_result, salary info, location, etc.
- **Primary queries:** By email, phone, score, salary, skills, location, status

### hr_clients
- Client company information
- Fields: client_name, etc.

### hr_client_contacts
- Contact persons for clients

### job_statuses
- Reference table for available job statuses
- Has `display_order` for sorting

## Environment Variables

Required environment variables (store in `.env` file - already gitignored):

```env
# Supabase Configuration
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
REACT_APP_SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI Configuration
REACT_APP_OPENAI_API_KEY=sk-...
```

**Important Security Notes:**
- `.env` is gitignored - never commit API keys
- `supabaseChatbot.ts` uses service role key (bypasses RLS) - use carefully
- `supabaseClient.ts` uses anon key (respects RLS)

## Development Workflow

### Initial Setup
```bash
npm install
# Create .env file with required environment variables
npm start
```

### Available Scripts

```bash
npm start       # Start development server at http://localhost:3000
npm test        # Run tests in interactive watch mode
npm run build   # Create production build in /build folder
npm run eject   # Eject from CRA (one-way, irreversible)
```

### Development Server
- Auto-reloads on file changes
- Displays lint errors in console
- TypeScript type checking enabled

## Code Conventions & Best Practices

### TypeScript
- **Strict mode enabled** (tsconfig.json:13)
- Target: ES5 for maximum compatibility
- Always define interfaces for props and state
- Use explicit types, avoid `any` (except where used in existing code)

### React Patterns
- **Functional components** with hooks (no class components)
- **useState** for local state
- **useEffect** for side effects
- **useRef** for DOM references (e.g., scroll-to-bottom)
- Props destructuring in component signatures

### Naming Conventions
- **Components:** PascalCase (e.g., `RecruitmentChatbot`)
- **Files:** Match component name (e.g., `RecruitmentChatbot.tsx`)
- **Functions:** camelCase (e.g., `handleSend`, `fetchJobs`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `SUGGESTED_QUESTIONS`, `CACHE_TTL`)
- **Types/Interfaces:** PascalCase (e.g., `Message`, `Candidate`)

### CSS Conventions
- Component-specific CSS files (e.g., `RecruitmentChatbot.css`)
- BEM-like naming: `.chatbot-container`, `.message-bubble`, `.avatar-user`
- State-based classes: `.message-assistant`, `.bubble-user`

### Error Handling
- Try-catch blocks for all async operations
- Console logging with emoji prefixes for visibility:
  - 🔍 - Search/query operations
  - ✅ - Success operations
  - 🚨/❌ - Errors
  - 📊 - Statistics/data
  - 🔥 - Important features
  - 🤖 - AI operations
- User-friendly error messages in UI

### Performance Optimizations
- **Response caching** with 10-minute TTL (chatService.ts:4-5)
- **Database query limits** (typically 20-30 results)
- **Conversation history limited** to last 6 messages for AI context
- **Token limits** on OpenAI requests (800 max tokens)

## AI Assistant Guidelines

### When Making Changes

1. **Always Read First**
   - Use the Read tool before editing any file
   - Understand the full context of the function/component

2. **Maintain Existing Patterns**
   - Follow the established code style
   - Keep the emoji logging convention
   - Maintain the error handling pattern

3. **Type Safety**
   - Add/update type definitions when changing data structures
   - Never use `any` if a proper type can be defined

4. **Testing Considerations**
   - Test new features with various query patterns
   - Check edge cases (empty results, null values, long text)
   - Verify TypeScript compilation: `npm run build`

5. **Database Queries**
   - Always use try-catch for Supabase calls
   - Set reasonable limits (10-30 records)
   - Use `.not('field', 'is', null)` for filtering nulls
   - Remember: `supabaseChatbot` bypasses RLS, `supabase` respects it

### Common Modification Scenarios

#### Adding a New Search Pattern
1. Add pattern detection logic to `smartSearch()` (chatService.ts:118)
2. Create helper function if needed (like `extractEmail()`)
3. Add corresponding database query
4. Return with appropriate type (e.g., `{ type: 'new_pattern', data: results }`)
5. Update system prompt if needed for AI interpretation

#### Adding a New Database Table
1. Define TypeScript interface in `src/types/index.ts`
2. Add query function in `chatService.ts`
3. Integrate into `smartSearch()` or create new endpoint
4. Update stats if relevant

#### Modifying UI Components
1. Read `RecruitmentChatbot.tsx` first
2. Update state if needed
3. Modify JSX and corresponding CSS file
4. Test loading states and error states

#### Changing AI Behavior
1. Modify system prompt in `sendMessage()` (chatService.ts:451-474)
2. Adjust temperature/max_tokens if needed
3. Update context building logic
4. Test with various queries

### Important Code Locations

- **Main chat logic:** src/services/chatService.ts:406-511
- **Search patterns:** src/services/chatService.ts:118-311
- **AI prompts:** src/services/chatService.ts:318, 360, 451
- **UI message rendering:** src/components/RecruitmentChatbot.tsx:173-194
- **Suggested questions:** src/components/RecruitmentChatbot.tsx:12-28
- **Type definitions:** src/types/index.ts
- **Environment setup:** src/lib/supabaseClient.ts, src/lib/supabaseChatbot.ts

### Security Considerations

1. **Never commit `.env` files**
2. **Service role key** gives full database access - use only in server-side logic
3. **API keys** are exposed in browser (React limitation) - consider backend proxy for production
4. **Input sanitization** - Be careful with `dangerouslySetInnerHTML` (currently used for formatting)
5. **SQL injection** - Supabase client handles this, but always use parameterized queries

### Known Limitations

1. **Client-side API keys** - OpenAI and Supabase keys exposed in browser
2. **No authentication** - App currently has no user auth system
3. **Limited markdown support** - Only bold and line breaks formatted
4. **No file uploads** - Resume viewing not implemented in UI
5. **Hard-coded job selection** - Always uses "all" as jobId
6. **Cache in memory** - Clears on page refresh

## Testing Strategy

### Current Test Setup
- Testing Library installed (@testing-library/react, @testing-library/jest-dom)
- Default CRA test configuration
- Command: `npm test`

### Recommended Test Coverage
1. Component rendering tests
2. Message sending and receiving
3. Search pattern extraction functions
4. Error handling scenarios
5. Cache behavior
6. UI state transitions (loading, error, success)

### Manual Testing Checklist
- [ ] Test each suggested question
- [ ] Test email search with valid/invalid emails
- [ ] Test phone search with various formats
- [ ] Test salary filters (above/below)
- [ ] Test score filters
- [ ] Test experience filters
- [ ] Test location search
- [ ] Test status filtering
- [ ] Test JD matching with long job descriptions
- [ ] Test clear chat functionality
- [ ] Test with empty database
- [ ] Test error messages with invalid API keys

## Git Workflow

### Current Branch
- Working on: `claude/claude-md-mi357uv15j3r2m6t-01DveS7xT81asG5Jftibme86`

### Git Commands
```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Stage and commit
git add .
git commit -m "feat: your descriptive message"

# Push to remote
git push -u origin branch-name
```

### Commit Message Conventions
- `feat:` - New features
- `fix:` - Bug fixes
- `refactor:` - Code refactoring
- `style:` - CSS/styling changes
- `docs:` - Documentation updates
- `test:` - Test additions/changes
- `chore:` - Build/config changes

## Troubleshooting Common Issues

### "Missing environment variable" error
- Check `.env` file exists in project root
- Verify all required variables are set
- Restart development server after changing .env

### Database query returns empty
- Check Supabase connection and credentials
- Verify table names and column names match code
- Check if RLS policies are blocking access (use service role key)

### OpenAI API errors
- Verify API key is valid
- Check rate limits and billing
- Verify model name is correct (gpt-4o-mini)

### TypeScript compilation errors
- Run `npm run build` to see all errors
- Check for missing type definitions
- Verify imports and interfaces

## Future Improvement Suggestions

1. **Backend API Layer** - Move OpenAI and Supabase calls to secure backend
2. **Authentication** - Add user login and role-based access
3. **Rich Markdown** - Support tables, lists, code blocks in responses
4. **File Handling** - Resume preview and download
5. **Advanced Filters** - Date ranges, multiple skills, custom queries
6. **Export Functionality** - Export search results to CSV/Excel
7. **Analytics Dashboard** - Visualizations for recruitment metrics
8. **Multi-language Support** - i18n for global use
9. **Voice Input** - Speech-to-text for queries
10. **Real-time Updates** - Supabase real-time subscriptions for live data

---

**Last Updated:** 2025-11-17
**Claude Code Version:** Latest
**Maintained By:** AI-assisted development with Claude Code

For questions or clarifications about this codebase, refer to this document first, then examine the specific files mentioned in the "Important Code Locations" section.
