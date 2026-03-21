from typing import List
from fastapi import APIRouter, Depends, Response
from sqlalchemy.ext.asyncio import AsyncSession
import io
import zipfile
import json

from database.db import get_db
from database.models.user_model import User
from database.schemas.history_schema import HistoryResponse, HistoryListResponse
from middleware.auth_middleware import get_current_user
from modules.history.service import (
    get_user_history,
    get_history_by_id,
    delete_history,
)

router = APIRouter(prefix="/history", tags=["History"])


@router.get("/", response_model=List[HistoryListResponse])
async def list_history(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """List all history records for the current user."""
    records = await get_user_history(current_user.id, db)
    return records


@router.get("/{history_id}", response_model=HistoryResponse)
async def get_history(
    history_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Get a specific history record by ID."""
    record = await get_history_by_id(history_id, current_user.id, db)
    return record


@router.delete("/{history_id}", status_code=204)
async def remove_history(
    history_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a specific history record by ID."""
    await delete_history(history_id, current_user.id, db)
    return None


@router.get("/{history_id}/download/zip")
async def download_specs_zip(
    history_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Download individual JSON files for a specific history record in a ZIP bundle."""
    try:
        record = await get_history_by_id(history_id, current_user.id, db)

        zip_buffer = io.BytesIO()
        with zipfile.ZipFile(zip_buffer, "w", zipfile.ZIP_DEFLATED) as zip_file:
            # record.output is a Dict[str, Any] from DB
            if isinstance(record.output, dict):
                for key, content in record.output.items():
                    filename = f"{key}.json"
                    json_content = json.dumps(content, indent=2)
                    zip_file.writestr(filename, json_content)
            else:
                 # Fallback just in case
                 zip_file.writestr("specs.json", json.dumps(record.output, indent=2))

        zip_buffer.seek(0)
        safe_name = "".join(
             c for c in record.requirement[:20] if c.isalnum() or c in (" ", "_")
        ).strip().replace(' ', '_')
         
        return Response(
            content=zip_buffer.getvalue(),
            media_type="application/zip",
            headers={
                "Content-Disposition": f"attachment; filename=specs_{safe_name}.zip"
            },
        )
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise e
