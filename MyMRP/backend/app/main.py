from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.api.v1.org.org import router as org_router

# Import users app to get its routes
from backend.app.api.v1.users import users

app = FastAPI(title="MyMRP API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include users routes (users.py has its own app, so we include its routes)
# We'll mount the users app at the root
from fastapi.mount import Mount
app.mount("/", users.app)

# Include org router
app.include_router(org_router)

@app.get("/")
async def root():
    return {"message": "MyMRP API is running"}
