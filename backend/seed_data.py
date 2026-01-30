"""Seed database with sample users for testing."""
from database import SessionLocal, init_db
from models import User, UserRole


def seed_users():
    """Create sample users for each role."""
    db = SessionLocal()
    
    try:
        # Check if users already exist
        existing = db.query(User).count()
        if existing > 0:
            print(f"Database already has {existing} users. Skipping seed.")
            return
        
        # Create sample users
        users = [
            User(name="Alice Student", role=UserRole.STUDENT, email="alice@jnu.edu"),
            User(name="Bob Student", role=UserRole.STUDENT, email="bob@jnu.edu"),
            User(name="Carol Admin", role=UserRole.ADMIN, email="carol@jnu.edu"),
            User(name="Dave Faculty", role=UserRole.FACULTY, email="dave@jnu.edu"),
            User(name="Eve Faculty", role=UserRole.FACULTY, email="eve@jnu.edu"),
        ]
        
        db.add_all(users)
        db.commit()
        
        print(f"✓ Seeded {len(users)} users successfully")
        for user in users:
            print(f"  - {user.name} ({user.role.value})")
    
    finally:
        db.close()


if __name__ == "__main__":
    init_db()
    seed_users()
