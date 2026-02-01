from sqlalchemy import Column, String, Integer, BigInteger, DateTime, Date, Time, func
from sqlalchemy.dialects.postgresql import UUID
import uuid
from backend.app.db.session import Base

class Supplier(Base):
    __tablename__ = "suppliers"
    __table_args__ = {'schema': 'planforge'}

    # Map Python attribute names to actual database column names
    # PostgreSQL lowercases unquoted identifiers, so columns are lowercase in the database
    supplierid = Column("supplierid", UUID(as_uuid=True), primary_key=True, server_default="gen_random_uuid()", index=True)
    suppliername = Column("suppliername", String(240))
    suppliersite = Column("suppliersite", String(240))
    address = Column("address", String(240))
    city = Column("city", String(50))
    district = Column("district", String(50))
    zipcode = Column("zincode", Integer)
    state = Column("state", String(50))
    country = Column("country", String(50))
    supaltername = Column("supaltername", String(240))
    supemail = Column("supemail", String(50))
    supsiteemail = Column("supsiteemail", String(50))
    supcontactper = Column("supcontactper", String(50))
    supcontactno = Column("supcontactno", BigInteger)
    notificationflag = Column("notificationflag", String(1))
    workinghours_start = Column("workinghours_start", Time)
    workinghours_end = Column("workinghours_end", Time)
    sitelatitude = Column("sitelatitude", String(50))
    sitelongitude = Column("sitelongitude", String(50))
    mfgleadtime = Column("mfgleadtime", Integer)
    supplyleadtime = Column("supplyleadtime", Integer)
    vendortype = Column("vendortype", String(50))
    onetimeflag = Column("onetimeflag", String(1), default="N")
    parentvendor = Column("parentvendor", String(240))
    minorderqty = Column("minorderqty", Integer)
    maxorderqty = Column("maxorderqty", Integer)
    smallbusinessflag = Column("smallbusinessflag", String(1), default="N")
    standardindustryclass = Column("standardindustryclass", String(50))
    holdflag = Column("holdflag", String(1), default="N")
    holdreason = Column("holdreason", String(240))
    holdby = Column("holdby", Integer)
    holddate = Column("holddate", Date)
    purholdflag = Column("purholdflag", String(1), default="N")
    purholdreason = Column("purholdreason", String(240))
    purholdby = Column("purholdby", Integer)
    purholddate = Column("purholddate", Date)
    inspectionrequiredflag = Column("inspectionrequiredflag", String(1), default="Y")
    receiptrequiredflag = Column("receiptrequiredflag", Integer)
    qtyrcvtolerance = Column("qtyrcvtolerance", Integer)
    daysearlyreceiptallowed = Column("daysearlyreceiptallowed", Integer)
    dayslatereceiptallowed = Column("dayslatereceiptallowed", Integer)
    allowunorderedreceiptsflag = Column("allowunorderedreceiptsflag", String(1), default="N")
    status = Column("status", String(10), default="Active")
    created_at = Column("created_at", DateTime(timezone=True), server_default=func.now())
    createdby = Column("createdby", Integer)
    last_login = Column("last_login", DateTime(timezone=True))
    startdate = Column("startdate", Date)
    enddate = Column("enddate", Date)
