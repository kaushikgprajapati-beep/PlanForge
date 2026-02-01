from fastapi import FastAPI, HTTPException, Depends, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, Annotated
from backend.app.crud.users.getUser import get_user_by_username
from backend.app.models.users import User
from backend.app.db.session import engine, SessionLocal
from sqlalchemy.orm import Session

app = FastAPI()

# Import and include org router
try:
    from backend.app.api.v1.org.org import router as org_router
    app.include_router(org_router)
except ImportError:
    pass  # Org router not available

# Import and include item router
try:
    from backend.app.api.v1.item.item import router as item_router
    app.include_router(item_router)
except ImportError:
    pass  # Item router not available

# Import and include bom router
try:
    from backend.app.api.v1.bom.bom import router as bom_router
    app.include_router(bom_router)
except ImportError:
    pass  # BOM router not available

# Import and include supplier router
try:
    from backend.app.api.v1.supplier.supplier import router as supplier_router
    app.include_router(supplier_router)
except ImportError:
    pass  # Supplier router not available

# Import and include customer router
try:
    from backend.app.api.v1.customer.customer import router as customer_router
    app.include_router(customer_router)
except ImportError:
    pass  # Customer router not available

# Import and include supplieritem router
try:
    from backend.app.api.v1.supplieritem.supplieritem import router as supplieritem_router
    app.include_router(supplieritem_router)
except ImportError:
    pass  # SupplierItem router not available

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],  # Add your frontend URL(s)
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],  # Allow all headers
)

User.metadata.create_all(bind=engine)

# What React sends when creating a user
class UserCreate(BaseModel):
    username: str
    userfullname: str
    email: str
    password_hash: str
    status: str = "Active"
    usertype: Optional[str] = None
    supplier: Optional[str] = None
    customer: Optional[str] = None
    employeeid: Optional[str] = None
    created_at: Optional[datetime] = None
    createdby: Optional[int] = None
    last_login: Optional[datetime] = None
    startdate: Optional[datetime] = None
    enddate: Optional[datetime] = None
    passworddate: Optional[datetime] = None
    passwordlife: Optional[int] = 90

# What FastAPI sends back to React (hides the password!)
class UserResponse(BaseModel):
    username: str
    userfullname: Optional[str] = None
    email: Optional[str] = None
    status: str
    usertype: Optional[str] = None
    supplier: Optional[str] = None
    customer: Optional[str] = None
    employeeid: Optional[str] = None
    startdate: Optional[datetime] = None
    enddate: Optional[datetime] = None

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session, Depends(get_db)]

@app.post("/users/")
async def create_user(user: UserCreate, db: db_dependency):
    # Use current time for created_at if not provided
    from datetime import datetime as dt
    created_at_value = user.created_at if user.created_at else dt.now()
    
    db_user = User(
        username=user.username,
        userfullname=user.userfullname,
        email=user.email,
        password_hash=user.password_hash,
        status=user.status or "Active",
        usertype=user.usertype,
        supplier=user.supplier,
        customer=user.customer,
        employeeid=user.employeeid,
        created_at=created_at_value,
        createdby=user.createdby,
        last_login=user.last_login,
        startdate=user.startdate,
        enddate=user.enddate,
        passworddate=user.passworddate,
        passwordlife=user.passwordlife or 90
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return {"message": "User created successfully", "username": db_user.username}

@app.get("/users/{username}", response_model=list[UserResponse])
async def read_user(username: str, db: db_dependency):
    # 1. Call the reusable function (returns list of users matching the pattern)
    results = get_user_by_username(db, username)
    # 2. Handle the case where no users are found
    if not results:
        raise HTTPException(status_code=404, detail="No users found!")
    # 3. Convert SQLAlchemy Row/tuple to dict for Pydantic model
    # When querying specific columns, SQLAlchemy returns Row objects
    users = []
    for result in results:
        try:
            # Try to convert Row to dict (SQLAlchemy 1.4+)
            if hasattr(result, '_asdict'):
                users.append(result._asdict())
            elif hasattr(result, '_mapping'):
                # SQLAlchemy 2.0+ uses _mapping
                users.append(dict(result._mapping))
            elif isinstance(result, tuple):
                # Fallback: convert tuple to dict manually
                users.append({
                    "username": result[0],
                    "userfullname": result[1],
                    "email": result[2],
                    "status": result[3],
                    "usertype": result[4],
                    "supplier": result[5],
                    "customer": result[6],
                    "employeeid": result[7],
                    "startdate": result[8],
                    "enddate": result[9]
                })
            else:
                users.append(result)
        except Exception as e:
            # If conversion fails, log and skip
            print(f"Error converting result to dict: {e}")
    return users

    #result = db.query(User).filter(User.username == username).first()
    #if result is None:
    #    raise HTTPException(status_code=404, detail="User not found")
    #return result

@app.delete("/users/{username}")
async def delete_user(username: str, db: db_dependency):    
    db_user = db.query(User).filter(User.username == username).first()
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    db.delete(db_user)
    db.commit()
    return {"detail": "User deleted"}   
