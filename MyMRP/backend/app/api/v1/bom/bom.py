from fastapi import FastAPI, HTTPException, Depends, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime, date
from typing import Optional, Annotated
from decimal import Decimal
from backend.app.crud.bom.getBom import get_bom_by_product_code, get_bom_by_id
from backend.app.models.bom import BOM
from backend.app.db.session import engine, SessionLocal
from sqlalchemy.orm import Session
import uuid

# Create router instead of app
router = APIRouter()

# Create app for standalone use (if needed)
app = FastAPI()

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Don't auto-create table - it should already exist in the database
# BOM.metadata.create_all(bind=engine)

# What React sends when creating/updating a BOM
class BOMCreate(BaseModel):
    product_code: str
    product_desc: str
    bom_version: Optional[str] = None
    bom_status: Optional[str] = "Active"
    bom_class: Optional[str] = "Product"
    startdate: Optional[date] = None
    enddate: Optional[date] = None
    prod_quantity: Optional[float] = None
    base_uom: Optional[str] = None
    bom_type: Optional[str] = "Manufacturing"
    operation: Optional[str] = None
    line_no: Optional[int] = None
    itemcode: Optional[str] = None
    itemdesc: Optional[str] = None
    quantity_per: Optional[float] = None
    component_uom: Optional[str] = None
    scrap_factor: Optional[float] = None
    itemtype: Optional[str] = "Input"
    supply_type: Optional[str] = "Purchased"
    lnstartdate: Optional[date] = None
    lnenddate: Optional[date] = None
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None

# What FastAPI sends back to React
class BOMResponse(BaseModel):
    bom_id: str
    product_code: str
    product_desc: str
    bom_version: Optional[str] = None
    bom_status: Optional[str] = None
    bom_class: Optional[str] = None
    startdate: Optional[date] = None
    enddate: Optional[date] = None
    prod_quantity: Optional[float] = None
    base_uom: Optional[str] = None
    bom_type: Optional[str] = None
    operation: Optional[str] = None
    line_no: Optional[int] = None
    itemcode: Optional[str] = None
    itemdesc: Optional[str] = None
    quantity_per: Optional[float] = None
    component_uom: Optional[str] = None
    scrap_factor: Optional[float] = None
    itemtype: Optional[str] = None
    supply_type: Optional[str] = None
    lnstartdate: Optional[date] = None
    lnenddate: Optional[date] = None
    created_at: Optional[datetime] = None
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session, Depends(get_db)]

@router.post("/bom/")
@app.post("/bom/")
async def create_bom(bom: BOMCreate, db: db_dependency):
    from datetime import datetime as dt
    created_at_value = dt.now()
    
    db_bom = BOM(
        product_code=bom.product_code,
        product_desc=bom.product_desc,
        bom_version=bom.bom_version,
        bom_status=bom.bom_status or "Active",
        bom_class=bom.bom_class or "Product",
        startdate=bom.startdate,
        enddate=bom.enddate,
        prod_quantity=Decimal(str(bom.prod_quantity)) if bom.prod_quantity is not None else None,
        base_uom=bom.base_uom,
        bom_type=bom.bom_type or "Manufacturing",
        operation=bom.operation,
        line_no=bom.line_no,
        itemcode=bom.itemcode,
        itemdesc=bom.itemdesc,
        quantity_per=Decimal(str(bom.quantity_per)) if bom.quantity_per is not None else None,
        component_uom=bom.component_uom,
        scrap_factor=Decimal(str(bom.scrap_factor)) if bom.scrap_factor is not None else None,
        itemtype=bom.itemtype or "Input",
        supply_type=bom.supply_type or "Purchased",
        lnstartdate=bom.lnstartdate,
        lnenddate=bom.lnenddate,
        created_at=created_at_value,
        createdby=bom.createdby,
        last_login=bom.last_login
    )
    db.add(db_bom)
    db.commit()
    db.refresh(db_bom)
    return {"message": "BOM created successfully", "bom_id": str(db_bom.bom_id), "product_code": db_bom.product_code}

@router.get("/bom/{product_code}", response_model=list[BOMResponse])
@app.get("/bom/{product_code}", response_model=list[BOMResponse])
async def read_bom(product_code: str, db: db_dependency):
    results = get_bom_by_product_code(db, product_code)
    if not results:
        raise HTTPException(status_code=404, detail="No BOMs found!")
    
    boms = []
    for bom in results:
        boms.append({
            "bom_id": str(bom.bom_id),
            "product_code": bom.product_code,
            "product_desc": bom.product_desc,
            "bom_version": bom.bom_version,
            "bom_status": bom.bom_status,
            "bom_class": bom.bom_class,
            "startdate": bom.startdate,
            "enddate": bom.enddate,
            "prod_quantity": float(bom.prod_quantity) if bom.prod_quantity is not None else None,
            "base_uom": bom.base_uom,
            "bom_type": bom.bom_type,
            "operation": bom.operation,
            "line_no": bom.line_no,
            "itemcode": bom.itemcode,
            "itemdesc": bom.itemdesc,
            "quantity_per": float(bom.quantity_per) if bom.quantity_per is not None else None,
            "component_uom": bom.component_uom,
            "scrap_factor": float(bom.scrap_factor) if bom.scrap_factor is not None else None,
            "itemtype": bom.itemtype,
            "supply_type": bom.supply_type,
            "lnstartdate": bom.lnstartdate,
            "lnenddate": bom.lnenddate,
            "created_at": bom.created_at,
            "createdby": bom.createdby,
            "last_login": bom.last_login
        })
    return boms

@router.get("/bom/id/{bom_id}", response_model=BOMResponse)
@app.get("/bom/id/{bom_id}", response_model=BOMResponse)
async def read_bom_by_id(bom_id: str, db: db_dependency):
    result = get_bom_by_id(db, bom_id)
    if result is None:
        raise HTTPException(status_code=404, detail="BOM not found!")
    return {
        "bom_id": str(result.bom_id),
        "product_code": result.product_code,
        "product_desc": result.product_desc,
        "bom_version": result.bom_version,
        "bom_status": result.bom_status,
        "bom_class": result.bom_class,
        "startdate": result.startdate,
        "enddate": result.enddate,
        "prod_quantity": float(result.prod_quantity) if result.prod_quantity is not None else None,
        "base_uom": result.base_uom,
        "bom_type": result.bom_type,
        "operation": result.operation,
        "line_no": result.line_no,
        "itemcode": result.itemcode,
        "itemdesc": result.itemdesc,
        "quantity_per": float(result.quantity_per) if result.quantity_per is not None else None,
        "component_uom": result.component_uom,
        "scrap_factor": float(result.scrap_factor) if result.scrap_factor is not None else None,
        "itemtype": result.itemtype,
        "supply_type": result.supply_type,
        "lnstartdate": result.lnstartdate,
        "lnenddate": result.lnenddate,
        "created_at": result.created_at,
        "createdby": result.createdby,
        "last_login": result.last_login
    }

@router.put("/bom/{bom_id}")
@app.put("/bom/{bom_id}")
async def update_bom(bom_id: str, bom: BOMCreate, db: db_dependency):
    db_bom = get_bom_by_id(db, bom_id)
    if db_bom is None:
        raise HTTPException(status_code=404, detail="BOM not found!")
    
    # Update all fields
    db_bom.product_code = bom.product_code
    db_bom.product_desc = bom.product_desc
    db_bom.bom_version = bom.bom_version
    db_bom.bom_status = bom.bom_status or "Active"
    db_bom.bom_class = bom.bom_class or "Product"
    db_bom.startdate = bom.startdate
    db_bom.enddate = bom.enddate
    db_bom.prod_quantity = Decimal(str(bom.prod_quantity)) if bom.prod_quantity is not None else None
    db_bom.base_uom = bom.base_uom
    db_bom.bom_type = bom.bom_type or "Manufacturing"
    db_bom.operation = bom.operation
    db_bom.line_no = bom.line_no
    db_bom.itemcode = bom.itemcode
    db_bom.itemdesc = bom.itemdesc
    db_bom.quantity_per = Decimal(str(bom.quantity_per)) if bom.quantity_per is not None else None
    db_bom.component_uom = bom.component_uom
    db_bom.scrap_factor = Decimal(str(bom.scrap_factor)) if bom.scrap_factor is not None else None
    db_bom.itemtype = bom.itemtype or "Input"
    db_bom.supply_type = bom.supply_type or "Purchased"
    db_bom.lnstartdate = bom.lnstartdate
    db_bom.lnenddate = bom.lnenddate
    db_bom.last_login = bom.last_login
    
    db.commit()
    db.refresh(db_bom)
    return {"message": "BOM updated successfully", "bom_id": str(db_bom.bom_id)}

@router.delete("/bom/{bom_id}")
@app.delete("/bom/{bom_id}")
async def delete_bom(bom_id: str, db: db_dependency):
    db_bom = get_bom_by_id(db, bom_id)
    if db_bom is None:
        raise HTTPException(status_code=404, detail="BOM not found")
    db.delete(db_bom)
    db.commit()
    return {"detail": "BOM deleted"}
