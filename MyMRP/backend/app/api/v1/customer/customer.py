from fastapi import FastAPI, HTTPException, Depends, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime, date, time
from typing import Optional, Annotated
from backend.app.crud.customer.getCustomer import get_customer_by_name, get_customer_by_id
from backend.app.models.customer import Customer
from backend.app.db.session import engine, SessionLocal
from sqlalchemy.orm import Session

router = APIRouter()
app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic model for creating a customer
class CustomerCreate(BaseModel):
    customername: str
    customerclass: Optional[str] = None
    customertype: Optional[str] = None
    brand: Optional[str] = None
    saleperson: Optional[str] = None
    customersite: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    district: Optional[str] = None
    zipcode: Optional[int] = None
    state: Optional[str] = None
    country: Optional[str] = None
    custaltername: Optional[str] = None
    custemail: Optional[str] = None
    custsiteemail: Optional[str] = None
    custcontactper: Optional[str] = None
    custcontactno: Optional[int] = None
    notificationflag: Optional[str] = None
    overshiptolerance: Optional[int] = None
    undershiptolerance: Optional[int] = None
    priority: Optional[str] = None
    shipmentrcvprefday: Optional[str] = None
    custtype: Optional[str] = None
    saleschannel: Optional[str] = None
    distributor: Optional[str] = None
    distributorsite: Optional[str] = None
    workinghours_start: Optional[str] = None  # Time as string HH:MM:SS
    workinghours_end: Optional[str] = None    # Time as string HH:MM:SS
    sitelatitude: Optional[str] = None
    sitelongitude: Optional[str] = None
    onetimeflag: Optional[str] = "N"
    parentcustomer: Optional[str] = None
    minorderqty: Optional[int] = None
    maxorderqty: Optional[int] = None
    smallbusinessflag: Optional[str] = "N"
    standardindustryclass: Optional[str] = None
    holdflag: Optional[str] = "N"
    holdreason: Optional[str] = None
    holdby: Optional[int] = None
    holddate: Optional[date] = None
    qtyshiptolerance: Optional[int] = None
    daysearlyshipallowed: Optional[int] = None
    dayslatershipallowed: Optional[int] = None
    allowundershipflag: Optional[str] = "N"
    status: Optional[str] = "Active"
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None
    startdate: Optional[date] = None
    enddate: Optional[date] = None

# Pydantic model for API response
class CustomerResponse(BaseModel):
    custid: str
    customername: str
    customerclass: Optional[str] = None
    customertype: Optional[str] = None
    brand: Optional[str] = None
    saleperson: Optional[str] = None
    customersite: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    district: Optional[str] = None
    zipcode: Optional[int] = None
    state: Optional[str] = None
    country: Optional[str] = None
    custaltername: Optional[str] = None
    custemail: Optional[str] = None
    custsiteemail: Optional[str] = None
    custcontactper: Optional[str] = None
    custcontactno: Optional[int] = None
    notificationflag: Optional[str] = None
    overshiptolerance: Optional[int] = None
    undershiptolerance: Optional[int] = None
    priority: Optional[str] = None
    shipmentrcvprefday: Optional[str] = None
    custtype: Optional[str] = None
    saleschannel: Optional[str] = None
    distributor: Optional[str] = None
    distributorsite: Optional[str] = None
    workinghours_start: Optional[str] = None
    workinghours_end: Optional[str] = None
    sitelatitude: Optional[str] = None
    sitelongitude: Optional[str] = None
    onetimeflag: Optional[str] = None
    parentcustomer: Optional[str] = None
    minorderqty: Optional[int] = None
    maxorderqty: Optional[int] = None
    smallbusinessflag: Optional[str] = None
    standardindustryclass: Optional[str] = None
    holdflag: Optional[str] = None
    holdreason: Optional[str] = None
    holdby: Optional[int] = None
    holddate: Optional[date] = None
    qtyshiptolerance: Optional[int] = None
    daysearlyshipallowed: Optional[int] = None
    dayslatershipallowed: Optional[int] = None
    allowundershipflag: Optional[str] = None
    status: Optional[str] = None
    created_at: Optional[datetime] = None
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None
    startdate: Optional[date] = None
    enddate: Optional[date] = None

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session, Depends(get_db)]

def parse_time(time_str: Optional[str]) -> Optional[time]:
    """Parse time string (HH:MM:SS or HH:MM) to time object"""
    if not time_str:
        return None
    try:
        parts = time_str.split(':')
        if len(parts) == 2:
            return time(int(parts[0]), int(parts[1]))
        elif len(parts) == 3:
            return time(int(parts[0]), int(parts[1]), int(parts[2]))
        return None
    except:
        return None

def time_to_str(t: Optional[time]) -> Optional[str]:
    """Convert time object to string HH:MM:SS"""
    if not t:
        return None
    return t.strftime("%H:%M:%S")

@router.post("/customer/")
@app.post("/customer/")
async def create_customer(customer: CustomerCreate, db: db_dependency):
    from datetime import datetime as dt
    created_at_value = dt.now()
    
    db_customer = Customer(
        customername=customer.customername,
        customerclass=customer.customerclass,
        customertype=customer.customertype,
        brand=customer.brand,
        saleperson=customer.saleperson,
        customersite=customer.customersite,
        address=customer.address,
        city=customer.city,
        district=customer.district,
        zipcode=customer.zipcode,
        state=customer.state,
        country=customer.country,
        custaltername=customer.custaltername,
        custemail=customer.custemail,
        custsiteemail=customer.custsiteemail,
        custcontactper=customer.custcontactper,
        custcontactno=customer.custcontactno,
        notificationflag=customer.notificationflag,
        overshiptolerance=customer.overshiptolerance,
        undershiptolerance=customer.undershiptolerance,
        priority=customer.priority,
        shipmentrcvprefday=customer.shipmentrcvprefday,
        custtype=customer.custtype,
        saleschannel=customer.saleschannel,
        distributor=customer.distributor,
        distributorsite=customer.distributorsite,
        workinghours_start=parse_time(customer.workinghours_start),
        workinghours_end=parse_time(customer.workinghours_end),
        sitelatitude=customer.sitelatitude,
        sitelongitude=customer.sitelongitude,
        onetimeflag=customer.onetimeflag or "N",
        parentcustomer=customer.parentcustomer,
        minorderqty=customer.minorderqty,
        maxorderqty=customer.maxorderqty,
        smallbusinessflag=customer.smallbusinessflag or "N",
        standardindustryclass=customer.standardindustryclass,
        holdflag=customer.holdflag or "N",
        holdreason=customer.holdreason,
        holdby=customer.holdby,
        holddate=customer.holddate,
        qtyshiptolerance=customer.qtyshiptolerance,
        daysearlyshipallowed=customer.daysearlyshipallowed,
        dayslatershipallowed=customer.dayslatershipallowed,
        allowundershipflag=customer.allowundershipflag or "N",
        status=customer.status or "Active",
        created_at=created_at_value,
        createdby=customer.createdby,
        last_login=customer.last_login,
        startdate=customer.startdate,
        enddate=customer.enddate
    )
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return {"message": "Customer created successfully", "custid": str(db_customer.custid), "customername": db_customer.customername}

@router.get("/customer/{customer_name}", response_model=list[CustomerResponse])
@app.get("/customer/{customer_name}", response_model=list[CustomerResponse])
async def read_customer(customer_name: str, db: db_dependency):
    results = get_customer_by_name(db, customer_name)
    if not results:
        raise HTTPException(status_code=404, detail="No customers found!")
    
    customers = []
    for customer in results:
        customers.append({
            "custid": str(customer.custid),
            "customername": customer.customername,
            "customerclass": customer.customerclass,
            "customertype": customer.customertype,
            "brand": customer.brand,
            "saleperson": customer.saleperson,
            "customersite": customer.customersite,
            "address": customer.address,
            "city": customer.city,
            "district": customer.district,
            "zipcode": customer.zipcode,
            "state": customer.state,
            "country": customer.country,
            "custaltername": customer.custaltername,
            "custemail": customer.custemail,
            "custsiteemail": customer.custsiteemail,
            "custcontactper": customer.custcontactper,
            "custcontactno": customer.custcontactno,
            "notificationflag": customer.notificationflag,
            "overshiptolerance": customer.overshiptolerance,
            "undershiptolerance": customer.undershiptolerance,
            "priority": customer.priority,
            "shipmentrcvprefday": customer.shipmentrcvprefday,
            "custtype": customer.custtype,
            "saleschannel": customer.saleschannel,
            "distributor": customer.distributor,
            "distributorsite": customer.distributorsite,
            "workinghours_start": time_to_str(customer.workinghours_start),
            "workinghours_end": time_to_str(customer.workinghours_end),
            "sitelatitude": customer.sitelatitude,
            "sitelongitude": customer.sitelongitude,
            "onetimeflag": customer.onetimeflag,
            "parentcustomer": customer.parentcustomer,
            "minorderqty": customer.minorderqty,
            "maxorderqty": customer.maxorderqty,
            "smallbusinessflag": customer.smallbusinessflag,
            "standardindustryclass": customer.standardindustryclass,
            "holdflag": customer.holdflag,
            "holdreason": customer.holdreason,
            "holdby": customer.holdby,
            "holddate": customer.holddate,
            "qtyshiptolerance": customer.qtyshiptolerance,
            "daysearlyshipallowed": customer.daysearlyshipallowed,
            "dayslatershipallowed": customer.dayslatershipallowed,
            "allowundershipflag": customer.allowundershipflag,
            "status": customer.status,
            "created_at": customer.created_at,
            "createdby": customer.createdby,
            "last_login": customer.last_login,
            "startdate": customer.startdate,
            "enddate": customer.enddate
        })
    return customers

@router.get("/customer/id/{customer_id}", response_model=CustomerResponse)
@app.get("/customer/id/{customer_id}", response_model=CustomerResponse)
async def read_customer_by_id(customer_id: str, db: db_dependency):
    customer = get_customer_by_id(db, customer_id)
    if customer is None:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    return {
        "custid": str(customer.custid),
        "customername": customer.customername,
        "customerclass": customer.customerclass,
        "customertype": customer.customertype,
        "brand": customer.brand,
        "saleperson": customer.saleperson,
        "customersite": customer.customersite,
        "address": customer.address,
        "city": customer.city,
        "district": customer.district,
        "zipcode": customer.zipcode,
        "state": customer.state,
        "country": customer.country,
        "custaltername": customer.custaltername,
        "custemail": customer.custemail,
        "custsiteemail": customer.custsiteemail,
        "custcontactper": customer.custcontactper,
        "custcontactno": customer.custcontactno,
        "notificationflag": customer.notificationflag,
        "overshiptolerance": customer.overshiptolerance,
        "undershiptolerance": customer.undershiptolerance,
        "priority": customer.priority,
        "shipmentrcvprefday": customer.shipmentrcvprefday,
        "custtype": customer.custtype,
        "saleschannel": customer.saleschannel,
        "distributor": customer.distributor,
        "distributorsite": customer.distributorsite,
        "workinghours_start": time_to_str(customer.workinghours_start),
        "workinghours_end": time_to_str(customer.workinghours_end),
        "sitelatitude": customer.sitelatitude,
        "sitelongitude": customer.sitelongitude,
        "onetimeflag": customer.onetimeflag,
        "parentcustomer": customer.parentcustomer,
        "minorderqty": customer.minorderqty,
        "maxorderqty": customer.maxorderqty,
        "smallbusinessflag": customer.smallbusinessflag,
        "standardindustryclass": customer.standardindustryclass,
        "holdflag": customer.holdflag,
        "holdreason": customer.holdreason,
        "holdby": customer.holdby,
        "holddate": customer.holddate,
        "qtyshiptolerance": customer.qtyshiptolerance,
        "daysearlyshipallowed": customer.daysearlyshipallowed,
        "dayslatershipallowed": customer.dayslatershipallowed,
        "allowundershipflag": customer.allowundershipflag,
        "status": customer.status,
        "created_at": customer.created_at,
        "createdby": customer.createdby,
        "last_login": customer.last_login,
        "startdate": customer.startdate,
        "enddate": customer.enddate
    }

@router.put("/customer/{customer_id}")
@app.put("/customer/{customer_id}")
async def update_customer(customer_id: str, customer: CustomerCreate, db: db_dependency):
    db_customer = get_customer_by_id(db, customer_id)
    if db_customer is None:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    db_customer.customername = customer.customername
    db_customer.customerclass = customer.customerclass
    db_customer.customertype = customer.customertype
    db_customer.brand = customer.brand
    db_customer.saleperson = customer.saleperson
    db_customer.customersite = customer.customersite
    db_customer.address = customer.address
    db_customer.city = customer.city
    db_customer.district = customer.district
    db_customer.zipcode = customer.zipcode
    db_customer.state = customer.state
    db_customer.country = customer.country
    db_customer.custaltername = customer.custaltername
    db_customer.custemail = customer.custemail
    db_customer.custsiteemail = customer.custsiteemail
    db_customer.custcontactper = customer.custcontactper
    db_customer.custcontactno = customer.custcontactno
    db_customer.notificationflag = customer.notificationflag
    db_customer.overshiptolerance = customer.overshiptolerance
    db_customer.undershiptolerance = customer.undershiptolerance
    db_customer.priority = customer.priority
    db_customer.shipmentrcvprefday = customer.shipmentrcvprefday
    db_customer.custtype = customer.custtype
    db_customer.saleschannel = customer.saleschannel
    db_customer.distributor = customer.distributor
    db_customer.distributorsite = customer.distributorsite
    db_customer.workinghours_start = parse_time(customer.workinghours_start)
    db_customer.workinghours_end = parse_time(customer.workinghours_end)
    db_customer.sitelatitude = customer.sitelatitude
    db_customer.sitelongitude = customer.sitelongitude
    db_customer.onetimeflag = customer.onetimeflag or "N"
    db_customer.parentcustomer = customer.parentcustomer
    db_customer.minorderqty = customer.minorderqty
    db_customer.maxorderqty = customer.maxorderqty
    db_customer.smallbusinessflag = customer.smallbusinessflag or "N"
    db_customer.standardindustryclass = customer.standardindustryclass
    db_customer.holdflag = customer.holdflag or "N"
    db_customer.holdreason = customer.holdreason
    db_customer.holdby = customer.holdby
    db_customer.holddate = customer.holddate
    db_customer.qtyshiptolerance = customer.qtyshiptolerance
    db_customer.daysearlyshipallowed = customer.daysearlyshipallowed
    db_customer.dayslatershipallowed = customer.dayslatershipallowed
    db_customer.allowundershipflag = customer.allowundershipflag or "N"
    db_customer.status = customer.status or "Active"
    db_customer.last_login = customer.last_login
    db_customer.startdate = customer.startdate
    db_customer.enddate = customer.enddate
    
    db.commit()
    db.refresh(db_customer)
    return {"message": "Customer updated successfully", "custid": str(db_customer.custid)}

@router.delete("/customer/{customer_id}")
@app.delete("/customer/{customer_id}")
async def delete_customer(customer_id: str, db: db_dependency):
    db_customer = get_customer_by_id(db, customer_id)
    if db_customer is None:
        raise HTTPException(status_code=404, detail="Customer not found")
    db.delete(db_customer)
    db.commit()
    return {"detail": "Customer deleted"}
