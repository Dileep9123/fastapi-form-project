from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import engine, session_local
from models import User
from database_models import Base, User as DBUser
from sqlalchemy.orm import Session 
from models import UserDTO
app = FastAPI()
Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware, 
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = session_local()
    try:
        yield db
    finally:
        db.close()

@app.post("/users/register", status_code=201)
def create_user(user: User, db: Session = Depends(get_db)):
    # Check if email already exists
    existing_email = db.query(DBUser).filter(DBUser.email == user.email).first()
    if existing_email:
        raise HTTPException(status_code=500, detail="Email already exists")
    
    # Check if username already exists
    existing_username = db.query(DBUser).filter(DBUser.username == user.username).first()
    if existing_username:
        raise HTTPException(status_code=500, detail="Username already exists")

    # Create new user if both checks pass
    db_user = DBUser(
        username=user.username,
        email=user.email,
        password=user.password,
        gender=user.gender,
        phone_number=user.phone_number
    )
    db.add(db_user)
    db.commit()
    return {"message": "User added successfully", "user": user}


@app.post("/users/login", status_code=200)
def login_user(dto: UserDTO, db: Session = Depends(get_db)):
    db_user = db.query(DBUser).filter(DBUser.email == dto.email).first()
    if not db_user or db_user.password != dto.password:
        raise HTTPException(status_code=401, detail="Invalid username or password")
    return {"message": "Login successful", "user": db_user}