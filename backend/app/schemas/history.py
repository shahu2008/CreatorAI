from datetime import datetime

from pydantic import BaseModel


class HistoryResponse(BaseModel):
    id: int
    tool: str
    prompt: str
    response: str
    created_at: datetime

    class Config:
        from_attributes = True