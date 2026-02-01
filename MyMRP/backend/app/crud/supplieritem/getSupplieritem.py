from sqlalchemy.orm import Session
from backend.app.models.supplieritem import SupplierItem

def get_supplieritem_by_name(db: Session, supplier_name: str):
    """Get supplier items by supplier name pattern (using LIKE)"""
    return db.query(SupplierItem).filter(
        SupplierItem.suppliername.like(f"%{supplier_name}%")
    ).all()

def get_supplieritem_by_id(db: Session, supplieritem_id: str):
    """Get a single supplier item by ID"""
    return db.query(SupplierItem).filter(
        SupplierItem.supplieritemid == supplieritem_id
    ).first()

def get_supplieritem_by_itemcode(db: Session, item_code: str):
    """Get supplier items by item code pattern (using LIKE)"""
    return db.query(SupplierItem).filter(
        SupplierItem.itemcode.like(f"%{item_code}%")
    ).all()
