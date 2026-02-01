from fastapi import FastAPI, HTTPException, Depends, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime, date
from typing import Optional, Annotated, List
from backend.app.crud.supplieritem.getSupplieritem import get_supplieritem_by_name, get_supplieritem_by_id, get_supplieritem_by_itemcode
from backend.app.models.supplieritem import SupplierItem
from backend.app.models.supplier import Supplier
from backend.app.models.item import Item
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

# Pydantic model for creating a supplier item
class SupplierItemCreate(BaseModel):
    suppliername: str
    suppliersite: Optional[str] = None
    itemcode: str
    itemdesc: Optional[str] = None
    puom: Optional[str] = None
    suom: Optional[str] = None
    itemtype: Optional[str] = None
    mfgleadtime: Optional[int] = None
    supplyleadtime: Optional[int] = None
    minorderqty: Optional[int] = None
    maxorderqty: Optional[int] = None
    status: Optional[str] = "Active"
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None
    startdate: Optional[date] = None
    enddate: Optional[date] = None

# Pydantic model for API response
class SupplierItemResponse(BaseModel):
    supplieritemid: str
    suppliername: str
    suppliersite: Optional[str] = None
    itemcode: str
    itemdesc: Optional[str] = None
    puom: Optional[str] = None
    suom: Optional[str] = None
    itemtype: Optional[str] = None
    mfgleadtime: Optional[int] = None
    supplyleadtime: Optional[int] = None
    minorderqty: Optional[int] = None
    maxorderqty: Optional[int] = None
    status: Optional[str] = None
    created_at: Optional[datetime] = None
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None
    startdate: Optional[date] = None
    enddate: Optional[date] = None

# Pydantic model for supplier names dropdown
class SupplierNameResponse(BaseModel):
    supplierid: str
    suppliername: str
    suppliersite: Optional[str] = None

# Pydantic model for item dropdown
class ItemDropdownResponse(BaseModel):
    itemid: str
    itemcode: str
    itemdesc: Optional[str] = None
    puom: Optional[str] = None
    suom: Optional[str] = None
    itemtype: Optional[str] = None

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session, Depends(get_db)]

# Get all supplier names for dropdown
@router.get("/supplieritem/suppliers", response_model=List[SupplierNameResponse])
@app.get("/supplieritem/suppliers", response_model=List[SupplierNameResponse])
async def get_supplier_names(db: db_dependency):
    """Get all suppliers for dropdown selection"""
    suppliers = db.query(Supplier.supplierid, Supplier.suppliername, Supplier.suppliersite).filter(
        Supplier.status == "Active"
    ).all()
    
    return [
        {
            "supplierid": str(s.supplierid),
            "suppliername": s.suppliername,
            "suppliersite": s.suppliersite
        }
        for s in suppliers
    ]

# Get all items for dropdown
@router.get("/supplieritem/items", response_model=List[ItemDropdownResponse])
@app.get("/supplieritem/items", response_model=List[ItemDropdownResponse])
async def get_item_codes(db: db_dependency):
    """Get all items for dropdown selection"""
    items = db.query(
        Item.itemid, Item.itemcode, Item.itemdesc, Item.puom, Item.suom, Item.itemtype
    ).filter(
        Item.status == "Active"
    ).all()
    
    return [
        {
            "itemid": str(i.itemid),
            "itemcode": i.itemcode,
            "itemdesc": i.itemdesc,
            "puom": i.puom,
            "suom": i.suom,
            "itemtype": i.itemtype
        }
        for i in items
    ]

@router.post("/supplieritem/")
@app.post("/supplieritem/")
async def create_supplieritem(supplieritem: SupplierItemCreate, db: db_dependency):
    from datetime import datetime as dt
    created_at_value = dt.now()
    
    db_supplieritem = SupplierItem(
        suppliername=supplieritem.suppliername,
        suppliersite=supplieritem.suppliersite,
        itemcode=supplieritem.itemcode,
        itemdesc=supplieritem.itemdesc,
        puom=supplieritem.puom,
        suom=supplieritem.suom,
        itemtype=supplieritem.itemtype,
        mfgleadtime=supplieritem.mfgleadtime,
        supplyleadtime=supplieritem.supplyleadtime,
        minorderqty=supplieritem.minorderqty,
        maxorderqty=supplieritem.maxorderqty,
        status=supplieritem.status or "Active",
        created_at=created_at_value,
        createdby=supplieritem.createdby,
        last_login=supplieritem.last_login,
        startdate=supplieritem.startdate,
        enddate=supplieritem.enddate
    )
    db.add(db_supplieritem)
    db.commit()
    db.refresh(db_supplieritem)
    return {"message": "Supplier Item created successfully", "supplieritemid": str(db_supplieritem.supplieritemid), "suppliername": db_supplieritem.suppliername}

@router.get("/supplieritem/{search_term}", response_model=list[SupplierItemResponse])
@app.get("/supplieritem/{search_term}", response_model=list[SupplierItemResponse])
async def read_supplieritem(search_term: str, db: db_dependency):
    # Try searching by supplier name first
    results = get_supplieritem_by_name(db, search_term)
    
    # If no results, try searching by item code
    if not results:
        results = get_supplieritem_by_itemcode(db, search_term)
    
    if not results:
        raise HTTPException(status_code=404, detail="No supplier items found!")
    
    supplieritems = []
    for si in results:
        supplieritems.append({
            "supplieritemid": str(si.supplieritemid),
            "suppliername": si.suppliername,
            "suppliersite": si.suppliersite,
            "itemcode": si.itemcode,
            "itemdesc": si.itemdesc,
            "puom": si.puom,
            "suom": si.suom,
            "itemtype": si.itemtype,
            "mfgleadtime": si.mfgleadtime,
            "supplyleadtime": si.supplyleadtime,
            "minorderqty": si.minorderqty,
            "maxorderqty": si.maxorderqty,
            "status": si.status,
            "created_at": si.created_at,
            "createdby": si.createdby,
            "last_login": si.last_login,
            "startdate": si.startdate,
            "enddate": si.enddate
        })
    return supplieritems

@router.get("/supplieritem/id/{supplieritem_id}", response_model=SupplierItemResponse)
@app.get("/supplieritem/id/{supplieritem_id}", response_model=SupplierItemResponse)
async def read_supplieritem_by_id(supplieritem_id: str, db: db_dependency):
    si = get_supplieritem_by_id(db, supplieritem_id)
    if si is None:
        raise HTTPException(status_code=404, detail="Supplier Item not found")
    
    return {
        "supplieritemid": str(si.supplieritemid),
        "suppliername": si.suppliername,
        "suppliersite": si.suppliersite,
        "itemcode": si.itemcode,
        "itemdesc": si.itemdesc,
        "puom": si.puom,
        "suom": si.suom,
        "itemtype": si.itemtype,
        "mfgleadtime": si.mfgleadtime,
        "supplyleadtime": si.supplyleadtime,
        "minorderqty": si.minorderqty,
        "maxorderqty": si.maxorderqty,
        "status": si.status,
        "created_at": si.created_at,
        "createdby": si.createdby,
        "last_login": si.last_login,
        "startdate": si.startdate,
        "enddate": si.enddate
    }

@router.put("/supplieritem/{supplieritem_id}")
@app.put("/supplieritem/{supplieritem_id}")
async def update_supplieritem(supplieritem_id: str, supplieritem: SupplierItemCreate, db: db_dependency):
    db_supplieritem = get_supplieritem_by_id(db, supplieritem_id)
    if db_supplieritem is None:
        raise HTTPException(status_code=404, detail="Supplier Item not found")
    
    db_supplieritem.suppliername = supplieritem.suppliername
    db_supplieritem.suppliersite = supplieritem.suppliersite
    db_supplieritem.itemcode = supplieritem.itemcode
    db_supplieritem.itemdesc = supplieritem.itemdesc
    db_supplieritem.puom = supplieritem.puom
    db_supplieritem.suom = supplieritem.suom
    db_supplieritem.itemtype = supplieritem.itemtype
    db_supplieritem.mfgleadtime = supplieritem.mfgleadtime
    db_supplieritem.supplyleadtime = supplieritem.supplyleadtime
    db_supplieritem.minorderqty = supplieritem.minorderqty
    db_supplieritem.maxorderqty = supplieritem.maxorderqty
    db_supplieritem.status = supplieritem.status or "Active"
    db_supplieritem.last_login = supplieritem.last_login
    db_supplieritem.startdate = supplieritem.startdate
    db_supplieritem.enddate = supplieritem.enddate
    
    db.commit()
    db.refresh(db_supplieritem)
    return {"message": "Supplier Item updated successfully", "supplieritemid": str(db_supplieritem.supplieritemid)}

@router.delete("/supplieritem/{supplieritem_id}")
@app.delete("/supplieritem/{supplieritem_id}")
async def delete_supplieritem(supplieritem_id: str, db: db_dependency):
    db_supplieritem = get_supplieritem_by_id(db, supplieritem_id)
    if db_supplieritem is None:
        raise HTTPException(status_code=404, detail="Supplier Item not found")
    db.delete(db_supplieritem)
    db.commit()
    return {"detail": "Supplier Item deleted"}
