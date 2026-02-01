from sqlalchemy.orm import Session
from backend.app.models.customer import Customer

def get_customer_by_name(db: Session, customer_name: str):
    """Get customers by name pattern (using LIKE)"""
    return db.query(Customer).filter(
        Customer.customername.like(f"%{customer_name}%")
    ).all()

def get_customer_by_id(db: Session, customer_id: str):
    """Get a single customer by ID"""
    return db.query(Customer).filter(
        Customer.custid == customer_id
    ).first()
