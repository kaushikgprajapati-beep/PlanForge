from sqlalchemy import Column, String, Integer, DateTime, Date, func
from sqlalchemy.dialects.postgresql import UUID
import uuid
from backend.app.db.session import Base

class Organization(Base):
    __tablename__ = "org"
    __table_args__ = {'schema': 'planforge'}

    # Map Python attribute names to actual database column names
    # PostgreSQL lowercases unquoted identifiers, so columns are lowercase in the database
    OrgID = Column("orgid", UUID(as_uuid=True), primary_key=True, server_default="gen_random_uuid()", index=True)
    OrgCode = Column("orgcode", String(50))
    OrgName = Column("orgname", String(100))
    OrgDescription = Column("orgdescription", String(100))
    Address = Column("address", String(100))
    City = Column("city", String(100))
    State = Column("state", String(100))
    Country = Column("country", String(100))
    Located = Column("located", String(30), default="Internal")
    Type = Column("type", String(30), default="FG Store")
    Lat = Column("lat", Integer)
    Long = Column("long", Integer)
    InvUOM = Column("invuom", String(10))
    OrgMngr = Column("orgmngr", String(100))
    OrgMngrPhone = Column("orgmngrphone", String(100))
    OrgMngrEmail = Column("orgmngremail", String(100))
    WorkCalendar = Column("workcalendar", String(100))
    WorkHourPerDay = Column("workhourperday", Integer)
    status = Column("status", String(10), default="Active")
    created_at = Column("created_at", DateTime(timezone=True), server_default=func.now())
    createdby = Column("createdby", Integer)
    last_login = Column("last_login", DateTime(timezone=True))
    startdate = Column("startdate", Date)
    enddate = Column("enddate", Date)
    WhsCapacityMin_sqft = Column("whscapacitymin_sqft", Integer)
    WhsCapacityMax_sqft = Column("whscapacitymax_sqft", Integer)
    WhsCapacityAlert = Column("whscapacityalert", Integer)
    WhsCleanCycle = Column("whscleancycle", String(3), default="Yes")
    WhsCleanCycleDays = Column("whscleancycledays", Integer)
    ProdMaintCycle = Column("prodmaintcycle", String(3), default="No")
    ProdCapacityFreqDays = Column("prodcapacityfreqdays", Integer)
    ProdCapacityMin_MT = Column("prodcapacitymin_mt", Integer)
    ProdCapacityMax_MT = Column("prodcapacitymax_mt", Integer)
    ProdCapacityAlert = Column("prodcapacityalert", Integer)
    ThirdParty = Column("thirdparty", String(3), default="No")
    TPName = Column("tpname", String(50))
