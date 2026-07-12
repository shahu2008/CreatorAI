from pydantic import BaseModel


class TopicRequest(BaseModel):
    topic: str


class PurposeRequest(BaseModel):
    purpose: str


class AIResult(BaseModel):
    title: str
    result: str