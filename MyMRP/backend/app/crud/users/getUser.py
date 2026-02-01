from sqlalchemy.orm import Session
from backend.app.models.users import User # Import your SQLAlchemy User model

def get_user_by_username(db: Session, username: str):
    
    """
    Reusable function to fetch specific user columns.
    Can be called by any route or internal logic.
    Returns all users matching the username pattern (LIKE search).
    """
    return db.query(
        User.username,
        User.userfullname,
        User.email,
        User.status,
        User.usertype,
        User.supplier,
        User.customer,
        User.employeeid,
        User.startdate,
        User.enddate
    ).filter(User.username.like(f"%{username}%")).all()

