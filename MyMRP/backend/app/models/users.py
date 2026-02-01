from sqlalchemy import Column, Integer, String, DateTime, func
from backend.app.db.session import Base

class User(Base):
    __tablename__ = "users"

    userid = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    userfullname = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    status = Column(String, default="Active")
    usertype = Column(String(50))
    supplier = Column(String(100))  # dropdown from supplier master
    customer = Column(String(100))  # dropdown from customer master
    employeeid = Column(String(20))
    created_at = Column(DateTime, server_default=func.now())
    createdby = Column(Integer)
    last_login = Column(DateTime)
    startdate = Column(DateTime)
    enddate = Column(DateTime)
    passworddate = Column(DateTime)
    passwordlife = Column(Integer)