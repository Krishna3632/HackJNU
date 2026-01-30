"""FastAPI routes - Minimal RESTful endpoints."""
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime

from models import Notice, Task, TaskAssignment, User, TaskStatus, UserRole
from schema import NoticeAIResponse, TaskComplete, UserTasksRequest
from ai_task_generator import generate_tasks_from_notice
from pdf_util import extract_text_from_pdf
from database import get_db


router = APIRouter()


@router.post("/notice/upload", response_model=dict)
async def upload_notice(
    pdf_file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload a notice PDF and generate tasks using ONE LLM call.
    
    Flow:
    1. Extract text from PDF
    2. Call LangChain task generator (SINGLE LLM call)
    3. Store notice and tasks in database
    4. Assign tasks to users based on owner role
    """
    # Validate file type
    if not pdf_file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")
    
    # Extract text from PDF
    pdf_content = await pdf_file.read()
    from io import BytesIO
    text = extract_text_from_pdf(BytesIO(pdf_content))
    
    if not text:
        raise HTTPException(status_code=400, detail="Failed to extract text from PDF")
    
    # Generate tasks using ONE LLM call
    try:
        ai_response: NoticeAIResponse = generate_tasks_from_notice(text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI task generation failed: {str(e)}")
    
    # Store notice
    notice = Notice(raw_text=text)
    db.add(notice)
    db.flush()  # Get notice.id
    
    # Store tasks and create assignments
    created_tasks = []
    for task_item in ai_response.tasks:
        # Create task
        task = Task(
            notice_id=notice.id,
            description=task_item.task,
            deadline=task_item.deadline,
            priority=task_item.priority
        )
        db.add(task)
        db.flush()  # Get task.id
        
        # Find users with matching role and assign
        users = db.query(User).filter(User.role == task_item.owner).all()
        
        for user in users:
            assignment = TaskAssignment(
                task_id=task.id,
                user_id=user.id,
                status=TaskStatus.PENDING
            )
            db.add(assignment)
        
        created_tasks.append({
            "id": task.id,
            "task": task.description,
            "owner": task_item.owner,
            "deadline": str(task.deadline),
            "priority": task.priority
        })
    
    db.commit()
    
    return {
        "notice_id": notice.id,
        "summary": ai_response.summary,
        "tasks_created": len(created_tasks),
        "tasks": created_tasks
    }


@router.get("/tasks/user/{user_id}")
def get_user_tasks(
    user_id: int,
    status: str = "all",
    db: Session = Depends(get_db)
):
    """Fetch all tasks assigned to a user."""
    # Verify user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Build query
    query = db.query(TaskAssignment).filter(TaskAssignment.user_id == user_id)
    
    if status != "all":
        try:
            status_enum = TaskStatus(status)
            query = query.filter(TaskAssignment.status == status_enum)
        except ValueError:
            raise HTTPException(status_code=400, detail="Invalid status value")
    
    assignments = query.all()
    
    # Format response
    tasks = []
    for assignment in assignments:
        task = assignment.task
        tasks.append({
            "assignment_id": assignment.id,
            "task_id": task.id,
            "description": task.description,
            "deadline": str(task.deadline),
            "priority": task.priority,
            "status": assignment.status.value,
            "updated_at": assignment.updated_at.isoformat()
        })
    
    return {
        "user_id": user_id,
        "user_name": user.name,
        "role": user.role.value,
        "total_tasks": len(tasks),
        "tasks": tasks
    }


@router.post("/tasks/complete")
def mark_task_complete(
    request: TaskComplete,
    db: Session = Depends(get_db)
):
    """Mark a task as completed."""
    # Find task assignment
    assignment = db.query(TaskAssignment).filter(
        TaskAssignment.task_id == request.task_id
    ).first()
    
    if not assignment:
        raise HTTPException(status_code=404, detail="Task assignment not found")
    
    # Update status
    assignment.status = TaskStatus.COMPLETED
    assignment.updated_at = datetime.utcnow()
    db.commit()
    
    return {
        "task_id": request.task_id,
        "status": "completed",
        "updated_at": assignment.updated_at.isoformat()
    }


@router.get("/health")
def health_check():
    """Simple health check endpoint."""
    return {"status": "healthy", "service": "JNU AI Agent"}
