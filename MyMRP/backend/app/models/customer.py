from sqlalchemy import Column, String, Integer, BigInteger, DateTime, Date, Time, func
from sqlalchemy.dialects.postgresql import UUID
import uuid
from backend.app.db.session import Base

class Customer(Base):
    __tablename__ = "customers"
    __table_args__ = {'schema': 'planforge'}

    # Map Python attribute names to actual database column names
    # PostgreSQL lowercases unquoted identifiers, so columns are lowercase in the database
    custid = Column("custid", UUID(as_uuid=True), primary_key=True, server_default="gen_random_uuid()", index=True)
    customername = Column("customername", String(240))
    customerclass = Column("class", String(30))  # 'class' is reserved in Python
    customertype = Column("type", String(30))    # 'type' is reserved in Python
    brand = Column("brand", String(30))
    saleperson = Column("saleperson", String(50))
    customersite = Column("customersite", String(240))
    address = Column("address", String(240))
    city = Column("city", String(50))
    district = Column("district", String(50))
    zipcode = Column("zincode", Integer)  # DB column is 'zincode'
    state = Column("state", String(50))
    country = Column("country", String(50))
    custaltername = Column("custaltername", String(240))
    custemail = Column("custemail", String(50))
    custsiteemail = Column("custsiteemail", String(50))
    custcontactper = Column("custcontactper", String(50))  # Contact person name
    custcontactno = Column("custcontactno", BigInteger)    # Phone number - using BigInteger
    notificationflag = Column("notificationflag", String(1))
    overshiptolerance = Column("overshiptolerance", Integer)
    undershiptolerance = Column("undershiptolerance", Integer)
    priority = Column("priority", String(10))
    shipmentrcvprefday = Column("shipmentrcvprefday", String(20))
    custtype = Column("custtype", String(30))
    saleschannel = Column("saleschannel", String(30))
    distributor = Column("distributor", String(30))
    distributorsite = Column("distributorsite", String(30))
    workinghours_start = Column("workinghours_start", Time)
    workinghours_end = Column("workinghours_end", Time)
    sitelatitude = Column("sitelatitude", String(50))
    sitelongitude = Column("sitelongitude", String(50))
    onetimeflag = Column("onetimeflag", String(1), default="N")
    parentcustomer = Column("parentcustomer", String(240))
    minorderqty = Column("minorderqty", Integer)
    maxorderqty = Column("maxorderqty", Integer)
    smallbusinessflag = Column("smallbusinessflag", String(1), default="N")
    standardindustryclass = Column("standardindustryclass", String(50))
    holdflag = Column("holdflag", String(1), default="N")
    holdreason = Column("holdreason", String(240))
    holdby = Column("holdby", Integer)
    holddate = Column("holddate", Date)
    qtyshiptolerance = Column("qtyshiptolerance", Integer)
    daysearlyshipallowed = Column("daysearlyshipallowed", Integer)
    dayslatershipallowed = Column("dayslatershipallowed", Integer)
    allowundershipflag = Column("allowundershipflag", String(1), default="N")
    status = Column("status", String(10), default="Active")
    created_at = Column("created_at", DateTime(timezone=True), server_default=func.now())
    createdby = Column("createdby", Integer)
    last_login = Column("last_login", DateTime(timezone=True))
    startdate = Column("startdate", Date)
    enddate = Column("enddate", Date)
