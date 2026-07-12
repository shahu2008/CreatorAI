from fastapi import APIRouter

from app.schemas.ai import (
    PromptRequest,
    PromptResponse,
    BlogRequest,
    BlogResponse,
)
from app.services.gemini_service import GeminiService

router = APIRouter(
    prefix="/ai",
    tags=["AI"],
)

gemini = GeminiService()


@router.post(
    "/chat",
    response_model=PromptResponse,
)
def ai_chat(
    request: PromptRequest,
):

    answer = gemini.generate(request.prompt)

    return PromptResponse(
        response=answer,
    )


@router.post(
    "/blog",
    response_model=BlogResponse,
)
def blog_writer(
    request: BlogRequest,
):

    blog = gemini.generate_blog(request.topic)

    title = request.topic

    return BlogResponse(
        title=title,
        content=blog,
    )