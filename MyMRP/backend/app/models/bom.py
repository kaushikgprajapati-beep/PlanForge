from sqlalchemy import Column, String, Integer, DateTime, Date, func, Numeric
from sqlalchemy.dialects.postgresql import UUID
import uuid
from backend.app.db.session import Base

class BOM(Base):
    __tablename__ = "bom"
    __table_args__ = {'schema': 'planforge'}

    # Map Python attribute names to actual database column names
    # PostgreSQL lowercases unquoted identifiers, so columns are lowercase in the database
    bom_id = Column("bom_id", UUID(as_uuid=True), primary_key=True, server_default="gen_random_uuid()", index=True)
    product_code = Column("product_code", String(50))
    product_desc = Column("product_desc", String(100))
    bom_version = Column("bom_version", String(20))
    bom_status = Column("bom_status", String(20), default="Active")
    bom_class = Column("bom_class", String(20), default="Product")
    startdate = Column("startdate", Date)
    enddate = Column("enddate", Date)
    prod_quantity = Column("prod_quantity", Numeric(18, 5))
    base_uom = Column("base_uom", String(5))
    bom_type = Column("bom_type", String(50), default="Manufacturing")
    operation = Column("operation", String(50))
    line_no = Column("line_no", Integer)
    itemcode = Column("itemcode", String(50))
    itemdesc = Column("itemdesc", String(100))
    quantity_per = Column("quantity_per", Numeric(18, 5))
    component_uom = Column("component_uom", String(5))
    scrap_factor = Column("scrap_factor", Numeric(18, 5))
    itemtype = Column("itemtype", String(5), default="Input")
    supply_type = Column("supply_type", String(20), default="Purchased")
    lnstartdate = Column("lnstartdate", Date)
    lnenddate = Column("lnenddate", Date)
    created_at = Column("created_at", DateTime(timezone=True), server_default=func.now())
    createdby = Column("createdby", Integer)
    last_login = Column("last_login", DateTime(timezone=True))
