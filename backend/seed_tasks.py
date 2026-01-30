"""Seed sample tasks for frontend testing."""
from datetime import date, timedelta
from database import SessionLocal, init_db
from models import Notice, Task, TaskAssignment, TaskStatus, User, UserRole


def seed_tasks() -> None:
    init_db()
    db = SessionLocal()
    try:
        if db.query(User).count() == 0:
            print("No users found. Run seed_data.py first.")
            return

        notice = Notice(raw_text="Test notice for frontend UI. Includes tasks for student, admin, and faculty.")
        db.add(notice)
        db.flush()

        tasks = [
            ("Submit semester registration form", UserRole.STUDENT, "high", date.today() + timedelta(days=5)),
            ("Upload attendance report", UserRole.FACULTY, "medium", date.today() + timedelta(days=3)),
            ("Publish exam schedule on portal", UserRole.ADMIN, "high", date.today() + timedelta(days=2)),
            ("Pay hostel fees", UserRole.STUDENT, "medium", date.today() + timedelta(days=10)),
        ]

        created = 0
        for desc, role, priority, deadline in tasks:
            task = Task(notice_id=notice.id, description=desc, deadline=deadline, priority=priority)
            db.add(task)
            db.flush()

            users = db.query(User).filter(User.role == role).all()
            for user in users:
                db.add(TaskAssignment(task_id=task.id, user_id=user.id, status=TaskStatus.PENDING))
            created += 1

        db.commit()
        print(f"✓ Created {created} tasks for notice {notice.id}")
    finally:
        db.close()


if __name__ == "__main__":
    seed_tasks()
