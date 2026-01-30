"""Quick validation test for MVP components."""
from datetime import date
from schema import TaskItem, NoticeAIResponse
from models import Base, User, Notice, Task, TaskAssignment, UserRole, TaskStatus
from pdf_util import clean_text
from agent_loop import check_and_update_tasks
import json


def test_schemas():
    """Test Pydantic schema validation."""
    print("Testing Pydantic schemas...")
    
    # Valid task
    task = TaskItem(
        task="Submit assignment by Friday",
        owner="student",
        deadline=date(2026, 3, 15),
        priority="high"
    )
    assert task.task == "Submit assignment by Friday"
    print("  ✓ TaskItem schema works")
    
    # Valid response
    response = NoticeAIResponse(
        summary=["Key announcement", "Important deadline"],
        tasks=[task]
    )
    assert len(response.tasks) == 1
    print("  ✓ NoticeAIResponse schema works")


def test_pdf_cleaning():
    """Test PDF text cleaning."""
    print("\nTesting PDF text cleaning...")
    
    dirty_text = """
    
    
    Page 1 of 5
    
    Important Notice
    
    
    This is an important announcement
    with excessive      whitespace
    
    Deadline: March 15, 2026
    
    
    """
    
    cleaned = clean_text(dirty_text)
    assert "Page 1 of 5" not in cleaned
    assert "Important Notice" in cleaned
    assert "March 15, 2026" in cleaned
    print("  ✓ Text cleaning works")


def test_models():
    """Test SQLAlchemy models."""
    print("\nTesting SQLAlchemy models...")
    
    # Create instances
    user = User(name="Test User", role=UserRole.STUDENT, email="test@jnu.edu")
    assert user.role == UserRole.STUDENT
    print("  ✓ User model works")
    
    notice = Notice(raw_text="Test notice")
    assert notice.raw_text == "Test notice"
    print("  ✓ Notice model works")
    
    task = Task(
        notice_id=1,
        description="Test task",
        deadline=date(2026, 3, 15),
        priority="high"
    )
    assert task.description == "Test task"
    print("  ✓ Task model works")
    
    assignment = TaskAssignment(
        task_id=1,
        user_id=1,
        status=TaskStatus.PENDING
    )
    assert assignment.status == TaskStatus.PENDING
    print("  ✓ TaskAssignment model works")


def test_imports():
    """Test all critical imports."""
    print("\nTesting imports...")
    
    try:
        from fastapi import FastAPI
        print("  ✓ FastAPI imports")
    except ImportError as e:
        print(f"  ✗ FastAPI import failed: {e}")
        return False
    
    try:
        from sqlalchemy.orm import Session
        print("  ✓ SQLAlchemy imports")
    except ImportError as e:
        print(f"  ✗ SQLAlchemy import failed: {e}")
        return False
    
    try:
        import pdfplumber
        print("  ✓ pdfplumber imports")
    except ImportError as e:
        print(f"  ✗ pdfplumber import failed: {e}")
        return False
    
    try:
        from apscheduler.schedulers.background import BackgroundScheduler
        print("  ✓ APScheduler imports")
    except ImportError as e:
        print(f"  ✗ APScheduler import failed: {e}")
        return False
    
    return True


if __name__ == "__main__":
    print("=" * 50)
    print("JNU AI Agent - MVP Validation Test")
    print("=" * 50)
    
    test_schemas()
    test_pdf_cleaning()
    test_models()
    
    if test_imports():
        print("\n" + "=" * 50)
        print("✅ All MVP components validated!")
        print("=" * 50)
        print("\nYou're ready to:")
        print("  1. Configure .env with database and API keys")
        print("  2. Run: python seed_data.py (after DB setup)")
        print("  3. Run: python main.py")
        print("  4. Access: http://localhost:8000/docs")
    else:
        print("\n❌ Some imports failed - check your setup")
