from pydantic import BaseModel


class PromptRequest(BaseModel):
    prompt: str


class PromptResponse(BaseModel):
    response: str


class BlogRequest(BaseModel):
    topic: str


class BlogResponse(BaseModel):
    title: str
    content: str


class EmailRequest(BaseModel):
    purpose: str


class EmailResponse(BaseModel):
    subject: str
    content: str