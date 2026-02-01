from fastapi import FastAPI, HTTPException, Depends, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime, date, time
from typing import Optional, Annotated
from backend.app.crud.supplier.getSupplier import get_supplier_by_name, get_supplier_by_id
from backend.app.models.supplier import Supplier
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

# Pydantic model for creating a supplier
class SupplierCreate(BaseModel):
    suppliername: str
    suppliersite: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    district: Optional[str] = None
    zipcode: Optional[int] = None
    state: Optional[str] = None
    country: Optional[str] = None
    supaltername: Optional[str] = None
    supemail: Optional[str] = None
    supsiteemail: Optional[str] = None
    supcontactper: Optional[str] = None
    supcontactno: Optional[int] = None
    notificationflag: Optional[str] = None
    workinghours_start: Optional[str] = None  # Time as string HH:MM:SS
    workinghours_end: Optional[str] = None    # Time as string HH:MM:SS
    sitelatitude: Optional[str] = None
    sitelongitude: Optional[str] = None
    mfgleadtime: Optional[int] = None
    supplyleadtime: Optional[int] = None
    vendortype: Optional[str] = None
    onetimeflag: Optional[str] = "N"
    parentvendor: Optional[str] = None
    minorderqty: Optional[int] = None
    maxorderqty: Optional[int] = None
    smallbusinessflag: Optional[str] = "N"
    standardindustryclass: Optional[str] = None
    holdflag: Optional[str] = "N"
    holdreason: Optional[str] = None
    holdby: Optional[int] = None
    holddate: Optional[date] = None
    purholdflag: Optional[str] = "N"
    purholdreason: Optional[str] = None
    purholdby: Optional[int] = None
    purholddate: Optional[date] = None
    inspectionrequiredflag: Optional[str] = "Y"
    receiptrequiredflag: Optional[int] = None
    qtyrcvtolerance: Optional[int] = None
    daysearlyreceiptallowed: Optional[int] = None
    dayslatereceiptallowed: Optional[int] = None
    allowunorderedreceiptsflag: Optional[str] = "N"
    status: Optional[str] = "Active"
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None
    startdate: Optional[date] = None
    enddate: Optional[date] = None

# Pydantic model for API response
class SupplierResponse(BaseModel):
    supplierid: str
    suppliername: str
    suppliersite: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    district: Optional[str] = None
    zipcode: Optional[int] = None
    state: Optional[str] = None
    country: Optional[str] = None
    supaltername: Optional[str] = None
    supemail: Optional[str] = None
    supsiteemail: Optional[str] = None
    supcontactper: Optional[str] = None
    supcontactno: Optional[int] = None
    notificationflag: Optional[str] = None
    workinghours_start: Optional[str] = None
    workinghours_end: Optional[str] = None
    sitelatitude: Optional[str] = None
    sitelongitude: Optional[str] = None
    mfgleadtime: Optional[int] = None
    supplyleadtime: Optional[int] = None
    vendortype: Optional[str] = None
    onetimeflag: Optional[str] = None
    parentvendor: Optional[str] = None
    minorderqty: Optional[int] = None
    maxorderqty: Optional[int] = None
    smallbusinessflag: Optional[str] = None
    standardindustryclass: Optional[str] = None
    holdflag: Optional[str] = None
    holdreason: Optional[str] = None
    holdby: Optional[int] = None
    holddate: Optional[date] = None
    purholdflag: Optional[str] = None
    purholdreason: Optional[str] = None
    purholdby: Optional[int] = None
    purholddate: Optional[date] = None
    inspectionrequiredflag: Optional[str] = None
    receiptrequiredflag: Optional[int] = None
    qtyrcvtolerance: Optional[int] = None
    daysearlyreceiptallowed: Optional[int] = None
    dayslatereceiptallowed: Optional[int] = None
    allowunorderedreceiptsflag: Optional[str] = None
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

@router.post("/supplier/")
@app.post("/supplier/")
async def create_supplier(supplier: SupplierCreate, db: db_dependency):
    from datetime import datetime as dt
    created_at_value = dt.now()
    
    db_supplier = Supplier(
        suppliername=supplier.suppliername,
        suppliersite=supplier.suppliersite,
        address=supplier.address,
        city=supplier.city,
        district=supplier.district,
        zipcode=supplier.zipcode,
        state=supplier.state,
        country=supplier.country,
        supaltername=supplier.supaltername,
        supemail=supplier.supemail,
        supsiteemail=supplier.supsiteemail,
        supcontactper=supplier.supcontactper,
        supcontactno=supplier.supcontactno,
        notificationflag=supplier.notificationflag,
        workinghours_start=parse_time(supplier.workinghours_start),
        workinghours_end=parse_time(supplier.workinghours_end),
        sitelatitude=supplier.sitelatitude,
        sitelongitude=supplier.sitelongitude,
        mfgleadtime=supplier.mfgleadtime,
        supplyleadtime=supplier.supplyleadtime,
        vendortype=supplier.vendortype,
        onetimeflag=supplier.onetimeflag or "N",
        parentvendor=supplier.parentvendor,
        minorderqty=supplier.minorderqty,
        maxorderqty=supplier.maxorderqty,
        smallbusinessflag=supplier.smallbusinessflag or "N",
        standardindustryclass=supplier.standardindustryclass,
        holdflag=supplier.holdflag or "N",
        holdreason=supplier.holdreason,
        holdby=supplier.holdby,
        holddate=supplier.holddate,
        purholdflag=supplier.purholdflag or "N",
        purholdreason=supplier.purholdreason,
        purholdby=supplier.purholdby,
        purholddate=supplier.purholddate,
        inspectionrequiredflag=supplier.inspectionrequiredflag or "Y",
        receiptrequiredflag=supplier.receiptrequiredflag,
        qtyrcvtolerance=supplier.qtyrcvtolerance,
        daysearlyreceiptallowed=supplier.daysearlyreceiptallowed,
        dayslatereceiptallowed=supplier.dayslatereceiptallowed,
        allowunorderedreceiptsflag=supplier.allowunorderedreceiptsflag or "N",
        status=supplier.status or "Active",
        created_at=created_at_value,
        createdby=supplier.createdby,
        last_login=supplier.last_login,
        startdate=supplier.startdate,
        enddate=supplier.enddate
    )
    db.add(db_supplier)
    db.commit()
    db.refresh(db_supplier)
    return {"message": "Supplier created successfully", "supplierid": str(db_supplier.supplierid), "suppliername": db_supplier.suppliername}

@router.get("/supplier/{supplier_name}", response_model=list[SupplierResponse])
@app.get("/supplier/{supplier_name}", response_model=list[SupplierResponse])
async def read_supplier(supplier_name: str, db: db_dependency):
    results = get_supplier_by_name(db, supplier_name)
    if not results:
        raise HTTPException(status_code=404, detail="No suppliers found!")
    
    suppliers = []
    for supplier in results:
        suppliers.append({
            "supplierid": str(supplier.supplierid),
            "suppliername": supplier.suppliername,
            "suppliersite": supplier.suppliersite,
            "address": supplier.address,
            "city": supplier.city,
            "district": supplier.district,
            "zipcode": supplier.zipcode,
            "state": supplier.state,
            "country": supplier.country,
            "supaltername": supplier.supaltername,
            "supemail": supplier.supemail,
            "supsiteemail": supplier.supsiteemail,
            "supcontactper": supplier.supcontactper,
            "supcontactno": supplier.supcontactno,
            "notificationflag": supplier.notificationflag,
            "workinghours_start": time_to_str(supplier.workinghours_start),
            "workinghours_end": time_to_str(supplier.workinghours_end),
            "sitelatitude": supplier.sitelatitude,
            "sitelongitude": supplier.sitelongitude,
            "mfgleadtime": supplier.mfgleadtime,
            "supplyleadtime": supplier.supplyleadtime,
            "vendortype": supplier.vendortype,
            "onetimeflag": supplier.onetimeflag,
            "parentvendor": supplier.parentvendor,
            "minorderqty": supplier.minorderqty,
            "maxorderqty": supplier.maxorderqty,
            "smallbusinessflag": supplier.smallbusinessflag,
            "standardindustryclass": supplier.standardindustryclass,
            "holdflag": supplier.holdflag,
            "holdreason": supplier.holdreason,
            "holdby": supplier.holdby,
            "holddate": supplier.holddate,
            "purholdflag": supplier.purholdflag,
            "purholdreason": supplier.purholdreason,
            "purholdby": supplier.purholdby,
            "purholddate": supplier.purholddate,
            "inspectionrequiredflag": supplier.inspectionrequiredflag,
            "receiptrequiredflag": supplier.receiptrequiredflag,
            "qtyrcvtolerance": supplier.qtyrcvtolerance,
            "daysearlyreceiptallowed": supplier.daysearlyreceiptallowed,
            "dayslatereceiptallowed": supplier.dayslatereceiptallowed,
            "allowunorderedreceiptsflag": supplier.allowunorderedreceiptsflag,
            "status": supplier.status,
            "created_at": supplier.created_at,
            "createdby": supplier.createdby,
            "last_login": supplier.last_login,
            "startdate": supplier.startdate,
            "enddate": supplier.enddate
        })
    return suppliers

@router.get("/supplier/id/{supplier_id}", response_model=SupplierResponse)
@app.get("/supplier/id/{supplier_id}", response_model=SupplierResponse)
async def read_supplier_by_id(supplier_id: str, db: db_dependency):
    supplier = get_supplier_by_id(db, supplier_id)
    if supplier is None:
        raise HTTPException(status_code=404, detail="Supplier not found")
    
    return {
        "supplierid": str(supplier.supplierid),
        "suppliername": supplier.suppliername,
        "suppliersite": supplier.suppliersite,
        "address": supplier.address,
        "city": supplier.city,
        "district": supplier.district,
        "zipcode": supplier.zipcode,
        "state": supplier.state,
        "country": supplier.country,
        "supaltername": supplier.supaltername,
        "supemail": supplier.supemail,
        "supsiteemail": supplier.supsiteemail,
        "supcontactper": supplier.supcontactper,
        "supcontactno": supplier.supcontactno,
        "notificationflag": supplier.notificationflag,
        "workinghours_start": time_to_str(supplier.workinghours_start),
        "workinghours_end": time_to_str(supplier.workinghours_end),
        "sitelatitude": supplier.sitelatitude,
        "sitelongitude": supplier.sitelongitude,
        "mfgleadtime": supplier.mfgleadtime,
        "supplyleadtime": supplier.supplyleadtime,
        "vendortype": supplier.vendortype,
        "onetimeflag": supplier.onetimeflag,
        "parentvendor": supplier.parentvendor,
        "minorderqty": supplier.minorderqty,
        "maxorderqty": supplier.maxorderqty,
        "smallbusinessflag": supplier.smallbusinessflag,
        "standardindustryclass": supplier.standardindustryclass,
        "holdflag": supplier.holdflag,
        "holdreason": supplier.holdreason,
        "holdby": supplier.holdby,
        "holddate": supplier.holddate,
        "purholdflag": supplier.purholdflag,
        "purholdreason": supplier.purholdreason,
        "purholdby": supplier.purholdby,
        "purholddate": supplier.purholddate,
        "inspectionrequiredflag": supplier.inspectionrequiredflag,
        "receiptrequiredflag": supplier.receiptrequiredflag,
        "qtyrcvtolerance": supplier.qtyrcvtolerance,
        "daysearlyreceiptallowed": supplier.daysearlyreceiptallowed,
        "dayslatereceiptallowed": supplier.dayslatereceiptallowed,
        "allowunorderedreceiptsflag": supplier.allowunorderedreceiptsflag,
        "status": supplier.status,
        "created_at": supplier.created_at,
        "createdby": supplier.createdby,
        "last_login": supplier.last_login,
        "startdate": supplier.startdate,
        "enddate": supplier.enddate
    }

@router.put("/supplier/{supplier_id}")
@app.put("/supplier/{supplier_id}")
async def update_supplier(supplier_id: str, supplier: SupplierCreate, db: db_dependency):
    db_supplier = get_supplier_by_id(db, supplier_id)
    if db_supplier is None:
        raise HTTPException(status_code=404, detail="Supplier not found")
    
    db_supplier.suppliername = supplier.suppliername
    db_supplier.suppliersite = supplier.suppliersite
    db_supplier.address = supplier.address
    db_supplier.city = supplier.city
    db_supplier.district = supplier.district
    db_supplier.zipcode = supplier.zipcode
    db_supplier.state = supplier.state
    db_supplier.country = supplier.country
    db_supplier.supaltername = supplier.supaltername
    db_supplier.supemail = supplier.supemail
    db_supplier.supsiteemail = supplier.supsiteemail
    db_supplier.supcontactper = supplier.supcontactper
    db_supplier.supcontactno = supplier.supcontactno
    db_supplier.notificationflag = supplier.notificationflag
    db_supplier.workinghours_start = parse_time(supplier.workinghours_start)
    db_supplier.workinghours_end = parse_time(supplier.workinghours_end)
    db_supplier.sitelatitude = supplier.sitelatitude
    db_supplier.sitelongitude = supplier.sitelongitude
    db_supplier.mfgleadtime = supplier.mfgleadtime
    db_supplier.supplyleadtime = supplier.supplyleadtime
    db_supplier.vendortype = supplier.vendortype
    db_supplier.onetimeflag = supplier.onetimeflag or "N"
    db_supplier.parentvendor = supplier.parentvendor
    db_supplier.minorderqty = supplier.minorderqty
    db_supplier.maxorderqty = supplier.maxorderqty
    db_supplier.smallbusinessflag = supplier.smallbusinessflag or "N"
    db_supplier.standardindustryclass = supplier.standardindustryclass
    db_supplier.holdflag = supplier.holdflag or "N"
    db_supplier.holdreason = supplier.holdreason
    db_supplier.holdby = supplier.holdby
    db_supplier.holddate = supplier.holddate
    db_supplier.purholdflag = supplier.purholdflag or "N"
    db_supplier.purholdreason = supplier.purholdreason
    db_supplier.purholdby = supplier.purholdby
    db_supplier.purholddate = supplier.purholddate
    db_supplier.inspectionrequiredflag = supplier.inspectionrequiredflag or "Y"
    db_supplier.receiptrequiredflag = supplier.receiptrequiredflag
    db_supplier.qtyrcvtolerance = supplier.qtyrcvtolerance
    db_supplier.daysearlyreceiptallowed = supplier.daysearlyreceiptallowed
    db_supplier.dayslatereceiptallowed = supplier.dayslatereceiptallowed
    db_supplier.allowunorderedreceiptsflag = supplier.allowunorderedreceiptsflag or "N"
    db_supplier.status = supplier.status or "Active"
    db_supplier.last_login = supplier.last_login
    db_supplier.startdate = supplier.startdate
    db_supplier.enddate = supplier.enddate
    
    db.commit()
    db.refresh(db_supplier)
    return {"message": "Supplier updated successfully", "supplierid": str(db_supplier.supplierid)}

@router.delete("/supplier/{supplier_id}")
@app.delete("/supplier/{supplier_id}")
async def delete_supplier(supplier_id: str, db: db_dependency):
    db_supplier = get_supplier_by_id(db, supplier_id)
    if db_supplier is None:
        raise HTTPException(status_code=404, detail="Supplier not found")
    db.delete(db_supplier)
    db.commit()
    return {"detail": "Supplier deleted"}
