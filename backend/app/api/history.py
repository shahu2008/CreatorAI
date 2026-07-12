from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.database.database import get_db
from app.models.user import User
from app.schemas.history import HistoryResponse
from app.services.history_service import HistoryService

router = APIRouter(
    prefix="/history",
    tags=["History"],
)


@router.get(
    "/",
    response_model=List[HistoryResponse],
)
def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return HistoryService.get_user_history(
        db,
        current_user.id,
    )