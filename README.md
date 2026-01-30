# JNU AI Execution Agent

AI-powered task execution agent for universities that converts notice PDFs into actionable tasks.

## Architecture

**Core Principle**: Simple, focused, production-ready MVP

- **FastAPI** backend (REST API)
- **LangChain** for task generation (**ONE LLM call per notice**)
- **Rule-based** follow-ups (no LLM, no extra chains)
- **PostgreSQL** for persistent memory
- **Pydantic** for strict validation

## Features

✅ Upload notice PDFs  
✅ AI extracts tasks with owners and deadlines  
✅ Store tasks in database (agent memory)  
✅ Periodic task checker (overdue detection)  
✅ User task retrieval  
✅ Task completion tracking  

## Project Structure

```
JNU/
├── main.py                 # FastAPI application
├── routes.py               # API endpoints
├── models.py               # SQLAlchemy ORM (agent memory)
├── schema.py               # Pydantic validation schemas
├── ai_task_generator.py    # LangChain task generator (1 LLM call)
├── agent_loop.py           # Rule-based task checker
├── pdf_util.py             # PDF text extraction
├── database.py             # DB configuration
├── seed_data.py            # Sample user data
├── scheduler.py            # Background task scheduler
└── requirements.txt        # Dependencies
```

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your PostgreSQL and OpenAI credentials
```

### 3. Initialize Database

```bash
python seed_data.py
```

### 4. Run the Application

```bash
python main.py
```

Server runs at: `http://localhost:8000`  
API docs: `http://localhost:8000/docs`

## API Endpoints

### Upload Notice PDF
```http
POST /api/v1/notice/upload
Content-Type: multipart/form-data

pdf_file: <file>
```

**Response:**
```json
{
  "notice_id": 1,
  "summary": ["Key point 1", "Key point 2"],
  "tasks_created": 3,
  "tasks": [
    {
      "id": 1,
      "task": "Submit assignment by March 15",
      "owner": "student",
      "deadline": "2026-03-15",
      "priority": "high"
    }
  ]
}
```

### Get User Tasks
```http
GET /api/v1/tasks/user/{user_id}?status=pending
```

### Mark Task Complete
```http
POST /api/v1/tasks/complete
Content-Type: application/json

{
  "task_id": 1
}
```

## Agent Loop (Background)

The agent periodically checks tasks and updates their status:

- **Overdue Detection**: Marks tasks past deadline as `overdue`
- **Reminders**: Flags tasks due within 24 hours
- **No LLM**: Pure rule-based logic

Run manually:
```bash
python -c "from agent_loop import run_agent_loop; from database import SessionLocal; db = SessionLocal(); run_agent_loop(db)"
```

Or start scheduler:
```bash
python scheduler.py
```

## Task Flow

1. **Upload PDF** → PDF text extracted
2. **AI Processing** → ONE LangChain call converts text to structured tasks
3. **Storage** → Tasks saved to PostgreSQL with assignments
4. **Monitoring** → Agent loop checks deadlines periodically
5. **Status Updates** → Tasks marked as overdue automatically

## Database Schema

- **User**: id, name, role (student/admin/faculty), email
- **Notice**: id, raw_text, created_at
- **Task**: id, notice_id, description, deadline, priority
- **TaskAssignment**: id, task_id, user_id, status, updated_at

## What's NOT Included (By Design)

❌ LangChain agents  
❌ Tool calling  
❌ Memory classes  
❌ Multiple chains  
❌ Chatbot features  
❌ Complex authentication (MVP)  

## Testing

```bash
# 1. Seed database with test users
python seed_data.py

# 2. Upload a test notice PDF via API docs
# Visit http://localhost:8000/docs

# 3. Check tasks for user ID 1
curl http://localhost:8000/api/v1/tasks/user/1

# 4. Run agent loop manually
python -c "from agent_loop import run_agent_loop; from database import SessionLocal; db = SessionLocal(); run_agent_loop(db)"
```

## Production Deployment

1. Set proper `DATABASE_URL` in environment
2. Configure CORS in `main.py`
3. Use production WSGI server (Gunicorn)
4. Set up cron job or cloud scheduler for agent loop
5. Add authentication middleware
6. Enable logging and monitoring

## License

MIT
