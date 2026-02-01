from sqlalchemy.orm import Session
from backend.app.models.supplier import Supplier

def get_supplier_by_name(db: Session, supplier_name: str):
    """Get suppliers by name pattern (using LIKE)"""
    return db.query(Supplier).filter(
        Supplier.suppliername.like(f"%{supplier_name}%")
    ).all()

def get_supplier_by_id(db: Session, supplier_id: str):
    """Get a single supplier by ID"""
    return db.query(Supplier).filter(
        Supplier.supplierid == supplier_id
    ).first()
