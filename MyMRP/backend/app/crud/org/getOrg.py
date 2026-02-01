from sqlalchemy.orm import Session
from backend.app.models.org import Organization

def get_org_by_code(db: Session, org_code: str):
    """
    Reusable function to fetch organization by code.
    Returns all organizations matching the code pattern (LIKE search).
    """
    return db.query(Organization).filter(Organization.OrgCode.like(f"%{org_code}%")).all()

def get_org_by_id(db: Session, org_id: str):
    """
    Get organization by ID.
    """
    return db.query(Organization).filter(Organization.OrgID == org_id).first()
