from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from database.db import get_db
from database.schemas.user_schema import UserCreate, UserResponse
from database.schemas.auth_schema import LoginRequest, TokenResponse
from modules.auth.service import create_user, authenticate_user

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/signup", response_model=UserResponse, status_code=201)
async def signup(body: UserCreate, db: AsyncSession = Depends(get_db)):
    """Register a new user account."""
    user = await create_user(body.email, body.password, body.name, db)
    return user


@router.post("/login", response_model=TokenResponse)
async def login(body: LoginRequest, db: AsyncSession = Depends(get_db)):
    """Login and receive a JWT access token."""
    token = await authenticate_user(body.email, body.password, db)
    return TokenResponse(access_token=token)
