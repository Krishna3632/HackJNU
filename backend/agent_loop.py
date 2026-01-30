"""Rule-based follow-up loop - NO LLM, NO LangChain.

This is the agent's periodic task checker that runs on schedule.
It updates task statuses based on deadlines using pure logic.
"""
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from models import Task, TaskAssignment, TaskStatus
import logging


logger = logging.getLogger(__name__)


def check_and_update_tasks(db: Session) -> dict:
    """
    Rule-based task status checker - runs periodically.
    
    Logic:
    - If deadline passed: mark as OVERDUE
    - If deadline within 24h: flag for reminder (future feature)
    - Skip completed tasks
    
    Args:
        db: Database session
        
    Returns:
        dict: Summary of updates made
    """
    now = datetime.utcnow().date()
    yesterday = now - timedelta(days=1)
    tomorrow = now + timedelta(days=1)
    
    stats = {
        "checked": 0,
        "marked_overdue": 0,
        "upcoming_reminders": 0,
        "completed_skipped": 0
    }
    
    # Fetch all non-completed task assignments
    pending_assignments = db.query(TaskAssignment).filter(
        TaskAssignment.status != TaskStatus.COMPLETED
    ).all()
    
    for assignment in pending_assignments:
        stats["checked"] += 1
        task = assignment.task
        
        # Skip if already completed
        if assignment.status == TaskStatus.COMPLETED:
            stats["completed_skipped"] += 1
            continue
        
        # Rule 1: Mark as OVERDUE if deadline has passed
        if task.deadline < now and assignment.status != TaskStatus.OVERDUE:
            assignment.status = TaskStatus.OVERDUE
            assignment.updated_at = datetime.utcnow()
            stats["marked_overdue"] += 1
            logger.info(f"Task {task.id} marked as OVERDUE (deadline: {task.deadline})")
        
        # Rule 2: Flag for reminder if deadline within 24 hours
        elif task.deadline <= tomorrow and assignment.status == TaskStatus.PENDING:
            stats["upcoming_reminders"] += 1
            logger.info(f"Task {task.id} deadline approaching: {task.deadline}")
            # Future: Send reminder notification here
    
    # Commit all status updates
    db.commit()
    
    logger.info(f"Agent loop completed: {stats}")
    return stats


def run_agent_loop(db: Session):
    """
    Main entry point for scheduled task checks.
    
    This should be called by a cron job or background scheduler.
    Example: Every 1 hour or daily at midnight.
    """
    try:
        stats = check_and_update_tasks(db)
        print(f"✓ Agent loop executed successfully: {stats}")
    except Exception as e:
        logger.error(f"Agent loop failed: {e}")
        raise
