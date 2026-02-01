from sqlalchemy import Column, String, Integer, DateTime, Date, func
from sqlalchemy.dialects.postgresql import UUID
import uuid
from backend.app.db.session import Base

class SupplierItem(Base):
    __tablename__ = "supplieritem"
    __table_args__ = {'schema': 'planforge'}

    # Map Python attribute names to actual database column names
    # PostgreSQL lowercases unquoted identifiers, so columns are lowercase in the database
    supplieritemid = Column("supplieritemid", UUID(as_uuid=True), primary_key=True, server_default="gen_random_uuid()", index=True)
    suppliername = Column("suppliername", String(240))
    suppliersite = Column("suppliersite", String(240))
    itemcode = Column("itemcode", String(50))
    itemdesc = Column("itemdesc", String(100))
    puom = Column("puom", String(5))
    suom = Column("suom", String(5))
    itemtype = Column("itemtype", String(20))
    mfgleadtime = Column("mfgleadtime", Integer)
    supplyleadtime = Column("supplyleadtime", Integer)
    minorderqty = Column("minorderqty", Integer)
    maxorderqty = Column("maxorderqty", Integer)
    status = Column("status", String(10), default="Active")
    created_at = Column("created_at", DateTime(timezone=True), server_default=func.now())
    createdby = Column("createdby", Integer)
    last_login = Column("last_login", DateTime(timezone=True))
    startdate = Column("startdate", Date)
    enddate = Column("enddate", Date)
