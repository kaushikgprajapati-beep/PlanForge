from sqlalchemy.orm import Session
from backend.app.models.item import Item

def get_item_by_code(db: Session, item_code: str):
    """
    Reusable function to fetch item by code.
    Returns all items matching the code pattern (LIKE search).
    """
    return db.query(Item).filter(Item.itemcode.like(f"%{item_code}%")).all()

def get_item_by_id(db: Session, item_id: str):
    """
    Get item by ID.
    """
    return db.query(Item).filter(Item.itemid == item_id).first()
