"""Pydantic schemas for strict validation of AI output and API requests."""
from datetime import date
from typing import Literal
from pydantic import BaseModel, Field, validator


class TaskItem(BaseModel):
    """Individual task extracted from notice."""
    task: str = Field(..., min_length=1, description="Clear, actionable task description")
    owner: Literal["student", "admin", "faculty"] = Field(..., description="Who is responsible")
    deadline: date = Field(..., description="When the task must be completed")
    priority: Literal["high", "medium", "low"] = Field(..., description="Task urgency")
    
    @validator('task')
    def task_not_empty(cls, v):
        if not v or v.strip() == "":
            raise ValueError("Task description cannot be empty")
        return v.strip()


class NoticeAIResponse(BaseModel):
    """AI-generated response from notice text - SINGLE LLM call output."""
    summary: list[str] = Field(..., description="Key points from the notice")
    tasks: list[TaskItem] = Field(..., description="Actionable tasks extracted")
    
    @validator('summary')
    def summary_not_empty(cls, v):
        if not v or len(v) == 0:
            raise ValueError("Summary cannot be empty")
        return v
    
    @validator('tasks')
    def tasks_not_empty(cls, v):
        if not v or len(v) == 0:
            raise ValueError("Must extract at least one task")
        return v


class TaskComplete(BaseModel):
    """Request to mark a task as completed."""
    task_id: int


class UserTasksRequest(BaseModel):
    """Request to fetch tasks for a user."""
    user_id: int
    status: Literal["pending", "completed", "overdue", "all"] = "all"