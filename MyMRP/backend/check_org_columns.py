"""Script to check actual column names in the org table"""
from sqlalchemy import inspect, create_engine
from backend.app.db.session import SQLALCHEMY_DATABASE_URL

engine = create_engine(SQLALCHEMY_DATABASE_URL)
inspector = inspect(engine)

try:
    columns = inspector.get_columns('org', schema='planforge')
    print("Actual column names in planforge.org table:")
    for col in columns:
        print(f"  - {col['name']}")
except Exception as e:
    print(f"Error: {e}")
    print("Trying without schema...")
    try:
        columns = inspector.get_columns('org')
        print("Column names in org table:")
        for col in columns:
            print(f"  - {col['name']}")
    except Exception as e2:
        print(f"Error: {e2}")
