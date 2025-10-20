from pydantic import BaseModel, Field, field_validator
import re

class User(BaseModel):
    username: str = Field(..., min_length=6, description="Username must be at least 6 characters long")
    email: str = Field(
        ...,
        pattern=r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$',
        description="Must be a valid email address"
    )
    password: str = Field(..., description="Password must be strong")
    gender: str = Field(..., pattern=r'^(male|female)$', description="Must be either 'male' or 'female'")
    phone_number: str = Field(..., pattern=r'^\d{10}$', description="Must be a 10-digit phone number")

    @field_validator("password")
    def validate_password(cls, value):
        if len(value) < 6:
            raise ValueError("Password must be at least 6 characters long")
        if not re.search(r"[A-Z]", value):
            raise ValueError("Password must contain at least one uppercase letter")
        if not re.search(r"[a-z]", value):
            raise ValueError("Password must contain at least one lowercase letter")
        if not re.search(r"\d", value):
            raise ValueError("Password must contain at least one digit")
        if not re.search(r"[@$!%*#?&]", value):
            raise ValueError("Password must contain at least one special character (@$!%*#?&)")
        return value


class UserDTO(BaseModel):  
    email: str = Field(
        ...,
        pattern=r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$',
        description="Must be a valid email address"
    )
    password: str

  
