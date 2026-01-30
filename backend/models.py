"""SQLAlchemy ORM models - Agent's persistent memory."""
from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, Date, ForeignKey, Enum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
import enum


Base = declarative_base()


class UserRole(str, enum.Enum):
    """User roles in the system."""
    STUDENT = "student"
    ADMIN = "admin"
    FACULTY = "faculty"


class TaskStatus(str, enum.Enum):
    """Task completion status - agent's tracking mechanism."""
    PENDING = "pending"
    COMPLETED = "completed"
    OVERDUE = "overdue"


class User(Base):
    """System users - task owners."""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    role = Column(Enum(UserRole), nullable=False)
    email = Column(String(255), unique=True)
    
    # Relationships
    task_assignments = relationship("TaskAssignment", back_populates="user")


class Notice(Base):
    """Original notice documents - source of truth."""
    __tablename__ = "notices"
    
    id = Column(Integer, primary_key=True, index=True)
    raw_text = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationships
    tasks = relationship("Task", back_populates="notice")


class Task(Base):
    """Tasks extracted by AI - agent's work units."""
    __tablename__ = "tasks"
    
    id = Column(Integer, primary_key=True, index=True)
    notice_id = Column(Integer, ForeignKey("notices.id"), nullable=False)
    description = Column(Text, nullable=False)
    deadline = Column(Date, nullable=False)
    priority = Column(String(20), nullable=False)  # high, medium, low
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationships
    notice = relationship("Notice", back_populates="tasks")
    assignments = relationship("TaskAssignment", back_populates="task")


class TaskAssignment(Base):
    """Task ownership and status tracking - agent's memory."""
    __tablename__ = "task_assignments"
    
    id = Column(Integer, primary_key=True, index=True)
    task_id = Column(Integer, ForeignKey("tasks.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    status = Column(Enum(TaskStatus), default=TaskStatus.PENDING, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    
    # Relationships
    task = relationship("Task", back_populates="assignments")
    user = relationship("User", back_populates="task_assignments")