from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from database.db import create_tables
from middleware.error_handler import global_exception_handler
from modules.auth.routes import router as auth_router
from modules.generation.routes import router as generation_router
from modules.history.routes import router as history_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup / shutdown lifecycle."""
    # Startup — create DB tables
    await create_tables()
    yield
    # Shutdown — nothing to clean up for now


def create_app() -> FastAPI:
    """Create and configure the FastAPI application."""
    app = FastAPI(
        title="Requirements Copilot API",
        description="GenAI-powered Requirements → User Stories & API Copilot",
        version="1.0.0",
        lifespan=lifespan,
    )

    # CORS — allow frontend origins
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # Tighten this in production
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Global exception handler
    app.add_exception_handler(Exception, global_exception_handler)

    # Register routers
    app.include_router(auth_router)
    app.include_router(generation_router)
    app.include_router(history_router)

    @app.get("/", tags=["Health"])
    async def health_check():
        return {"status": "ok", "service": "Requirements Copilot API"}

    return app


app = create_app()
