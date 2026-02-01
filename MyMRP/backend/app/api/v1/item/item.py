from fastapi import FastAPI, HTTPException, Depends, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime, date
from typing import Optional, Annotated
from backend.app.crud.item.getItem import get_item_by_code, get_item_by_id
from backend.app.models.item import Item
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
# Item.metadata.create_all(bind=engine)

# What React sends when creating/updating an item
class ItemCreate(BaseModel):
    itemcode: str
    itemdesc: str
    puom: Optional[str] = None
    suom: Optional[str] = None
    itemtype: Optional[str] = None
    safetystk: Optional[int] = None
    minorderqty: Optional[int] = None
    maxorderqty: Optional[int] = None
    leadtime: Optional[int] = None
    purchasable: Optional[str] = None
    saleable: Optional[str] = None
    makebuy: Optional[str] = None
    produceable: Optional[str] = None
    trading: Optional[str] = None
    rawitem: Optional[str] = None
    pkgitem: Optional[str] = None
    spareitem: Optional[str] = None
    purchaseorg: Optional[str] = None
    salesorg: Optional[str] = None
    productionorg: Optional[str] = None
    dimensionx: Optional[int] = None
    dimensiony: Optional[int] = None
    weight: Optional[int] = None
    abcclass: Optional[str] = None
    customerclass: Optional[str] = None
    salesclass: Optional[str] = None
    storageclass: Optional[str] = None
    glclass: Optional[str] = None
    image1: Optional[str] = None
    image2: Optional[str] = None
    image3: Optional[str] = None
    image4: Optional[str] = None
    image5: Optional[str] = None
    status: Optional[str] = "Active"
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None
    startdate: Optional[date] = None
    enddate: Optional[date] = None

# What FastAPI sends back to React
class ItemResponse(BaseModel):
    itemid: str
    itemcode: str
    itemdesc: str
    puom: Optional[str] = None
    suom: Optional[str] = None
    itemtype: Optional[str] = None
    safetystk: Optional[int] = None
    minorderqty: Optional[int] = None
    maxorderqty: Optional[int] = None
    leadtime: Optional[int] = None
    purchasable: Optional[str] = None
    saleable: Optional[str] = None
    makebuy: Optional[str] = None
    produceable: Optional[str] = None
    trading: Optional[str] = None
    rawitem: Optional[str] = None
    pkgitem: Optional[str] = None
    spareitem: Optional[str] = None
    purchaseorg: Optional[str] = None
    salesorg: Optional[str] = None
    productionorg: Optional[str] = None
    dimensionx: Optional[int] = None
    dimensiony: Optional[int] = None
    weight: Optional[int] = None
    abcclass: Optional[str] = None
    customerclass: Optional[str] = None
    salesclass: Optional[str] = None
    storageclass: Optional[str] = None
    glclass: Optional[str] = None
    image1: Optional[str] = None
    image2: Optional[str] = None
    image3: Optional[str] = None
    image4: Optional[str] = None
    image5: Optional[str] = None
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

@router.post("/item/")
@app.post("/item/")
async def create_item(item: ItemCreate, db: db_dependency):
    from datetime import datetime as dt
    created_at_value = dt.now()
    
    db_item = Item(
        itemcode=item.itemcode,
        itemdesc=item.itemdesc,
        puom=item.puom,
        suom=item.suom,
        itemtype=item.itemtype,
        safetystk=item.safetystk,
        minorderqty=item.minorderqty,
        maxorderqty=item.maxorderqty,
        leadtime=item.leadtime,
        purchasable=item.purchasable,
        saleable=item.saleable,
        makebuy=item.makebuy,
        produceable=item.produceable,
        trading=item.trading,
        rawitem=item.rawitem,
        pkgitem=item.pkgitem,
        spareitem=item.spareitem,
        purchaseorg=item.purchaseorg,
        salesorg=item.salesorg,
        productionorg=item.productionorg,
        dimensionx=item.dimensionx,
        dimensiony=item.dimensiony,
        weight=item.weight,
        abcclass=item.abcclass,
        customerclass=item.customerclass,
        salesclass=item.salesclass,
        storageclass=item.storageclass,
        glclass=item.glclass,
        image1=item.image1,
        image2=item.image2,
        image3=item.image3,
        image4=item.image4,
        image5=item.image5,
        status=item.status or "Active",
        created_at=created_at_value,
        createdby=item.createdby,
        last_login=item.last_login,
        startdate=item.startdate,
        enddate=item.enddate
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return {"message": "Item created successfully", "itemid": str(db_item.itemid), "itemcode": db_item.itemcode}

@router.get("/item/{item_code}", response_model=list[ItemResponse])
@app.get("/item/{item_code}", response_model=list[ItemResponse])
async def read_item(item_code: str, db: db_dependency):
    results = get_item_by_code(db, item_code)
    if not results:
        raise HTTPException(status_code=404, detail="No items found!")
    
    items = []
    for item in results:
        items.append({
            "itemid": str(item.itemid),
            "itemcode": item.itemcode,
            "itemdesc": item.itemdesc,
            "puom": item.puom,
            "suom": item.suom,
            "itemtype": item.itemtype,
            "safetystk": item.safetystk,
            "minorderqty": item.minorderqty,
            "maxorderqty": item.maxorderqty,
            "leadtime": item.leadtime,
            "purchasable": item.purchasable,
            "saleable": item.saleable,
            "makebuy": item.makebuy,
            "produceable": item.produceable,
            "trading": item.trading,
            "rawitem": item.rawitem,
            "pkgitem": item.pkgitem,
            "spareitem": item.spareitem,
            "purchaseorg": item.purchaseorg,
            "salesorg": item.salesorg,
            "productionorg": item.productionorg,
            "dimensionx": item.dimensionx,
            "dimensiony": item.dimensiony,
            "weight": item.weight,
            "abcclass": item.abcclass,
            "customerclass": item.customerclass,
            "salesclass": item.salesclass,
            "storageclass": item.storageclass,
            "glclass": item.glclass,
            "image1": item.image1,
            "image2": item.image2,
            "image3": item.image3,
            "image4": item.image4,
            "image5": item.image5,
            "status": item.status,
            "created_at": item.created_at,
            "createdby": item.createdby,
            "last_login": item.last_login,
            "startdate": item.startdate,
            "enddate": item.enddate
        })
    return items

@router.get("/item/id/{item_id}", response_model=ItemResponse)
@app.get("/item/id/{item_id}", response_model=ItemResponse)
async def read_item_by_id(item_id: str, db: db_dependency):
    result = get_item_by_id(db, item_id)
    if result is None:
        raise HTTPException(status_code=404, detail="Item not found!")
    return {
        "itemid": str(result.itemid),
        "itemcode": result.itemcode,
        "itemdesc": result.itemdesc,
        "puom": result.puom,
        "suom": result.suom,
        "itemtype": result.itemtype,
        "safetystk": result.safetystk,
        "minorderqty": result.minorderqty,
        "maxorderqty": result.maxorderqty,
        "leadtime": result.leadtime,
        "purchasable": result.purchasable,
        "saleable": result.saleable,
        "makebuy": result.makebuy,
        "produceable": result.produceable,
        "trading": result.trading,
        "rawitem": result.rawitem,
        "pkgitem": result.pkgitem,
        "spareitem": result.spareitem,
        "purchaseorg": result.purchaseorg,
        "salesorg": result.salesorg,
        "productionorg": result.productionorg,
        "dimensionx": result.dimensionx,
        "dimensiony": result.dimensiony,
        "weight": result.weight,
        "abcclass": result.abcclass,
        "customerclass": result.customerclass,
        "salesclass": result.salesclass,
        "storageclass": result.storageclass,
        "glclass": result.glclass,
        "image1": result.image1,
        "image2": result.image2,
        "image3": result.image3,
        "image4": result.image4,
        "image5": result.image5,
        "status": result.status,
        "created_at": result.created_at,
        "createdby": result.createdby,
        "last_login": result.last_login,
        "startdate": result.startdate,
        "enddate": result.enddate
    }

@router.put("/item/{item_id}")
@app.put("/item/{item_id}")
async def update_item(item_id: str, item: ItemCreate, db: db_dependency):
    db_item = get_item_by_id(db, item_id)
    if db_item is None:
        raise HTTPException(status_code=404, detail="Item not found!")
    
    # Update all fields
    db_item.itemcode = item.itemcode
    db_item.itemdesc = item.itemdesc
    db_item.puom = item.puom
    db_item.suom = item.suom
    db_item.itemtype = item.itemtype
    db_item.safetystk = item.safetystk
    db_item.minorderqty = item.minorderqty
    db_item.maxorderqty = item.maxorderqty
    db_item.leadtime = item.leadtime
    db_item.purchasable = item.purchasable
    db_item.saleable = item.saleable
    db_item.makebuy = item.makebuy
    db_item.produceable = item.produceable
    db_item.trading = item.trading
    db_item.rawitem = item.rawitem
    db_item.pkgitem = item.pkgitem
    db_item.spareitem = item.spareitem
    db_item.purchaseorg = item.purchaseorg
    db_item.salesorg = item.salesorg
    db_item.productionorg = item.productionorg
    db_item.dimensionx = item.dimensionx
    db_item.dimensiony = item.dimensiony
    db_item.weight = item.weight
    db_item.abcclass = item.abcclass
    db_item.customerclass = item.customerclass
    db_item.salesclass = item.salesclass
    db_item.storageclass = item.storageclass
    db_item.glclass = item.glclass
    db_item.image1 = item.image1
    db_item.image2 = item.image2
    db_item.image3 = item.image3
    db_item.image4 = item.image4
    db_item.image5 = item.image5
    db_item.status = item.status or "Active"
    db_item.last_login = item.last_login
    db_item.startdate = item.startdate
    db_item.enddate = item.enddate
    
    db.commit()
    db.refresh(db_item)
    return {"message": "Item updated successfully", "itemid": str(db_item.itemid)}

@router.delete("/item/{item_id}")
@app.delete("/item/{item_id}")
async def delete_item(item_id: str, db: db_dependency):
    db_item = get_item_by_id(db, item_id)
    if db_item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(db_item)
    db.commit()
    return {"detail": "Item deleted"}
