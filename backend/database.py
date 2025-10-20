from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker 

db_url = "postgresql://postgres:?Dileep%409123$@localhost:5432/python"
engine = create_engine(db_url)
session_local = sessionmaker(autocommit=False, autoflush=False, bind=engine)