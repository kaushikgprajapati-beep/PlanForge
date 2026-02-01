from sqlalchemy.orm import Session
from backend.app.models.bom import BOM

def get_bom_by_product_code(db: Session, product_code: str):
    """
    Reusable function to fetch BOM by product code.
    Returns all BOMs matching the product code pattern (LIKE search).
    """
    return db.query(BOM).filter(BOM.product_code.like(f"%{product_code}%")).all()

def get_bom_by_id(db: Session, bom_id: str):
    """
    Get BOM by ID.
    """
    return db.query(BOM).filter(BOM.bom_id == bom_id).first()
