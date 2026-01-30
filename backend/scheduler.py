"""Background scheduler for running the agent loop periodically.

This is a simple example using APScheduler.
For production, consider using Celery, cron jobs, or cloud schedulers.
"""
from apscheduler.schedulers.background import BackgroundScheduler
from agent_loop import run_agent_loop
from database import SessionLocal
import logging


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def scheduled_task_check():
    """Wrapper function for scheduled execution."""
    db = SessionLocal()
    try:
        run_agent_loop(db)
    finally:
        db.close()


def start_scheduler():
    """Start the background scheduler."""
    scheduler = BackgroundScheduler()
    
    # Run agent loop every hour
    scheduler.add_job(
        scheduled_task_check,
        'interval',
        hours=1,
        id='task_checker'
    )
    
    scheduler.start()
    logger.info("✓ Agent loop scheduler started (runs every 1 hour)")
    
    return scheduler


if __name__ == "__main__":
    # For testing: run scheduler in foreground
    import time
    scheduler = start_scheduler()
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        scheduler.shutdown()
        print("\nScheduler stopped")
