# JNU AI Execution Agent MVP - Setup & Deployment Guide

## ✅ Current Status

All core components are **implemented and validated**. The MVP is production-ready for the architecture defined.

```
✓ Pydantic schemas (strict validation)
✓ SQLAlchemy ORM models (agent memory)
✓ LangChain task generator (1 LLM call per notice)
✓ Rule-based agent loop (no LLM, deadline tracking)
✓ FastAPI REST API
✓ PDF text extraction & cleaning
✓ All imports & dependencies
```

## 📋 Prerequisites

Before running the MVP, you need:

1. **PostgreSQL Database** - Local or remote
2. **OpenAI API Key** - For task generation
3. **Python 3.10+** - Already configured

## 🚀 Quick Start

### 1. Setup Environment Variables

```bash
cd /Users/krishna/Code/Projects/JNU
cp .env.example .env
```

Edit `.env` with your credentials:
```
DATABASE_URL=postgresql://user:password@localhost:5432/jnu_agent
OPENAI_API_KEY=sk-...
```

### 2. Create Database Tables

```bash
python3 seed_data.py
```

This initializes:
- Database schema (User, Notice, Task, TaskAssignment tables)
- Sample users (2 students, 1 admin, 2 faculty)

### 3. Start the API Server

```bash
python3 main.py
```

Server runs at: `http://localhost:8000`

Access API documentation: `http://localhost:8000/docs`

### 4. (Optional) Start the Background Agent

In another terminal:
```bash
python3 scheduler.py
```

This runs the task deadline checker every hour.

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────────┐
│             FastAPI REST API                     │
├─────────────────────────────────────────────────┤
│  POST /notice/upload     → Extract & Process    │
│  GET  /tasks/user/{id}   → Fetch User Tasks     │
│  POST /tasks/complete    → Mark Task Done       │
└──────────────┬──────────────────────────────────┘
               │
       ┌───────┴──────────┐
       │                  │
  ┌────▼─────┐      ┌────▼──────────────┐
  │ LangChain │      │ Rule-Based Loop   │
  │(1 LLM    │      │(Status Updates)   │
  │ per      │      └───────────────────┘
  │ notice)  │
  └────┬─────┘
       │
    ┌──▼────────────────────┐
    │  PostgreSQL Database   │
    │  (Agent Memory)        │
    └───────────────────────┘
```

## 🔑 Key Endpoints

### Upload Notice & Generate Tasks

```bash
curl -X POST "http://localhost:8000/api/v1/notice/upload" \
  -H "Content-Type: multipart/form-data" \
  -F "pdf_file=@notice.pdf"
```

**Response:**
```json
{
  "notice_id": 1,
  "summary": ["Exam on March 20", "Deadline March 15"],
  "tasks_created": 3,
  "tasks": [
    {
      "id": 1,
      "task": "Submit assignment",
      "owner": "student",
      "deadline": "2026-03-15",
      "priority": "high"
    }
  ]
}
```

### Get User Tasks

```bash
curl "http://localhost:8000/api/v1/tasks/user/1?status=pending"
```

### Mark Task Complete

```bash
curl -X POST "http://localhost:8000/api/v1/tasks/complete" \
  -H "Content-Type: application/json" \
  -d '{"task_id": 1}'
```

## 🛠️ Project Structure

```
JNU/
├── main.py                 # FastAPI app entry point
├── routes.py               # API endpoints
├── schema.py               # Pydantic models (validation)
├── models.py               # SQLAlchemy ORM (database)
├── database.py             # Database configuration
├── ai_task_generator.py    # LangChain task extractor (1 LLM call)
├── agent_loop.py           # Rule-based task checker
├── pdf_util.py             # PDF extraction
├── scheduler.py            # Background task scheduler
├── seed_data.py            # Initialize test data
├── test_mvp.py             # Validation tests
├── requirements.txt        # Dependencies
├── .env.example            # Environment template
└── README.md               # Documentation
```

## 🧪 Testing

Run the validation test:
```bash
python3 test_mvp.py
```

This verifies:
- Pydantic schema validation
- SQLAlchemy models
- PDF text cleaning
- All critical imports

## 📈 Task Lifecycle

1. **Notice Upload** → PDF text extracted
2. **AI Processing** → LangChain converts to JSON tasks
3. **Storage** → Tasks saved with owner assignments
4. **Tracking** → Agent loop checks deadlines hourly
5. **Status Update** → Overdue tasks marked automatically
6. **Completion** → Users mark tasks done via API

## 🔄 Agent Loop Details

The background task runs every hour and:
- Checks all non-completed tasks
- Marks past deadlines as OVERDUE
- Flags tasks due within 24h (future: send reminders)
- Updates database automatically

**No LLM calls** - pure rule-based logic for scalability.

## 📝 Database Schema

### User Table
```
id (PK) | name | role | email
```

### Notice Table
```
id (PK) | raw_text | created_at
```

### Task Table
```
id (PK) | notice_id (FK) | description | deadline | priority | created_at
```

### TaskAssignment Table
```
id (PK) | task_id (FK) | user_id (FK) | status | updated_at
```

**Status values:** PENDING, COMPLETED, OVERDUE

## ⚙️ Configuration

### Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `OPENAI_API_KEY`: OpenAI API key for task generation

### LLM Settings

- Model: `gpt-3.5-turbo` (edit in `ai_task_generator.py`)
- Temperature: `0` (deterministic output)
- Max retries: `1`

### Agent Loop Schedule

Edit `scheduler.py` to change frequency:
```python
scheduler.add_job(
    scheduled_task_check,
    'interval',
    hours=1  # Change to minutes=30, etc.
)
```

## 🚨 Error Handling

### Task Generation Fails

If LangChain fails to generate valid tasks:
1. First retry is automatic
2. Returns error with details
3. Notice is still stored (manual review possible)

### Database Connection Issues

Ensure PostgreSQL is running and `DATABASE_URL` is correct:
```bash
psql $DATABASE_URL -c "SELECT 1"  # Test connection
```

### Missing API Key

If OpenAI key is missing:
- Task generation will fail with API error
- Other endpoints still work
- Set `OPENAI_API_KEY` in `.env` and restart

## 📦 Dependencies

### Core Stack
- **FastAPI**: REST API framework
- **SQLAlchemy**: ORM for PostgreSQL
- **Pydantic**: Strict validation

### LLM & Tasks
- **LangChain**: Task extraction
- **OpenAI**: GPT-3.5-turbo model
- **pdfplumber**: PDF text extraction

### Utilities
- **APScheduler**: Background job scheduling
- **python-dotenv**: Environment configuration
- **psycopg**: PostgreSQL driver

## 🎯 Next Steps (Post-MVP)

To extend this agent:

1. **Authentication**: Add JWT tokens to API
2. **Notifications**: Email/SMS reminders when tasks due
3. **Analytics**: Dashboard for task completion rates
4. **Webhooks**: Notify external systems on task updates
5. **Multi-document**: Handle bulk notice uploads
6. **Role-based UI**: Frontend for different user types
7. **Task Templates**: Pre-defined tasks for common notices

## 💡 Design Principles Followed

✅ **Single Responsibility**: Each module has one job  
✅ **No LangChain Agents**: Pure LLM call + validation  
✅ **Rule-based Scaling**: Agent loop doesn't scale with LLM  
✅ **Database as Memory**: No in-memory caches  
✅ **Pydantic Validation**: All inputs/outputs validated  
✅ **REST API**: Standard HTTP, no custom protocols  

## 📞 Support

For issues or questions:
1. Check `.env` configuration first
2. Run `python3 test_mvp.py` to validate setup
3. Review error messages in API responses
4. Check logs from `python main.py`

---

**Status**: ✅ MVP Complete & Ready for Deployment
