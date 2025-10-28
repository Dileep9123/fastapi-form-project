from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import User, UserDTO
from connection import users_collection
import json
from bson import json_util

app = FastAPI()

app.add_middleware(
    CORSMiddleware, 
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/users/register", status_code=201)
async def create_user(user: User):
    # Check if email already exists
    existing_email = users_collection.find_one({"email": user.email})
    if existing_email:
        raise HTTPException(status_code=400, detail="Email already exists")
    
    # Check if username already exists
    existing_username = users_collection.find_one({"username": user.username})
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already exists")

    # Create new user if both checks pass
    user_dict = user.dict(exclude={'id'})
    result = users_collection.insert_one(user_dict)
    user_dict['id'] = str(result.inserted_id)
    
    return {
        "message": "User added successfully", 
        "user": json.loads(json_util.dumps(user_dict))
    }

@app.post("/users/login", status_code=200)
async def login_user(dto: UserDTO):
    user = users_collection.find_one({"email": dto.email, "password": dto.password})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    return {
        "message": "Login successful",
        "user": json.loads(json_util.dumps(user))
    }