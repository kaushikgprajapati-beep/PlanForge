from sqlalchemy import Column, String, Integer, DateTime, Date, func, CHAR
from sqlalchemy.dialects.postgresql import UUID
import uuid
from backend.app.db.session import Base

class Item(Base):
    __tablename__ = "item"
    __table_args__ = {'schema': 'planforge'}

    # Map Python attribute names to actual database column names
    # PostgreSQL lowercases unquoted identifiers, so columns are lowercase in the database
    itemid = Column("itemid", UUID(as_uuid=True), primary_key=True, server_default="gen_random_uuid()", index=True)
    itemcode = Column("itemcode", String(50))
    itemdesc = Column("itemdesc", String(100))
    puom = Column("puom", String(5))
    suom = Column("suom", String(5))
    itemtype = Column("itemtype", String(20))
    safetystk = Column("safetystk", Integer)
    minorderqty = Column("minorderqty", Integer)
    maxorderqty = Column("maxorderqty", Integer)
    leadtime = Column("leadtime", Integer)
    purchasable = Column("purchasable", CHAR(1))
    saleable = Column("saleable", CHAR(1))
    makebuy = Column("makebuy", String(5))
    produceable = Column("produceable", CHAR(1))
    trading = Column("trading", CHAR(1))
    rawitem = Column("rawitem", CHAR(1))
    pkgitem = Column("pkgitem", CHAR(1))
    spareitem = Column("spareitem", CHAR(1))
    purchaseorg = Column("purchaseorg", String(50))
    salesorg = Column("salesorg", String(50))
    productionorg = Column("productionorg", String(50))
    dimensionx = Column("dimensionx", Integer)
    dimensiony = Column("dimensiony", Integer)
    weight = Column("weight", Integer)
    abcclass = Column("abcclass", CHAR(1))
    customerclass = Column("customerclass", String(40))
    salesclass = Column("salesclass", String(40))
    storageclass = Column("storageclass", String(40))
    glclass = Column("glclass", String(40))
    image1 = Column("image1", String(300))
    image2 = Column("image2", String(300))
    image3 = Column("image3", String(300))
    image4 = Column("image4", String(300))
    image5 = Column("image5", String(300))
    status = Column("status", String(10), default="Active")
    created_at = Column("created_at", DateTime(timezone=True), server_default=func.now())
    createdby = Column("createdby", Integer)
    last_login = Column("last_login", DateTime(timezone=True))
    startdate = Column("startdate", Date)
    enddate = Column("enddate", Date)
