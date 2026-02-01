from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base

# 1. Define the DB URL  = "database_type://username:password@host:port/database_name"
#SQLALCHEMY_DATABASE_URL = "postgresql://postgres:Welcome123@localhost:5432/planforge"

SQLALCHEMY_DATABASE_URL = "postgresql://postgres:Welcome123@localhost:5432/planforge?options=-csearch_path%3Dplanforge"

# 2. Create the Engine # This handles the actual connection to the database
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# 3. Create SessionLocal # Each instance of SessionLocal will be a database session
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# 4. Create a Base class # Our models (tables) will inherit from this class
Base = declarative_base()

def get_db():   #add context manager for session
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close() # Ensures the connection is closed even if there's an error