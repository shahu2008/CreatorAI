from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.schemas.ai import (
    PromptRequest,
    PromptResponse,
)

from app.schemas.tools import (
    TopicRequest,
    PurposeRequest,
    AIResult,
)

from app.database.database import get_db
from app.models.user import User
from app.auth.dependencies import get_current_user

from app.services.gemini_service import GeminiService
from app.services.history_service import HistoryService

from app.prompts.blog import BLOG_PROMPT
from app.prompts.email import EMAIL_PROMPT
from app.prompts.instagram import INSTAGRAM_PROMPT
from app.prompts.youtube import YOUTUBE_PROMPT
from app.prompts.seo import SEO_PROMPT
from app.prompts.ideas import IDEAS_PROMPT

router = APIRouter(
    prefix="/ai",
    tags=["AI"],
)

gemini = GeminiService()


@router.post("/chat", response_model=PromptResponse)
def chat(
    request: PromptRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    result = gemini.generate(request.prompt)

    HistoryService.save(
        db=db,
        user_id=current_user.id,
        tool="Chat",
        prompt=request.prompt,
        response=result,
    )

    return PromptResponse(response=result)


@router.post("/blog", response_model=AIResult)
def blog(
    request: TopicRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    result = gemini.generate_from_template(
        BLOG_PROMPT,
        topic=request.topic,
    )

    HistoryService.save(
        db=db,
        user_id=current_user.id,
        tool="Blog",
        prompt=request.topic,
        response=result,
    )

    return AIResult(
        title=request.topic,
        result=result,
    )


@router.post("/email", response_model=AIResult)
def email(
    request: PurposeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    result = gemini.generate_from_template(
        EMAIL_PROMPT,
        purpose=request.purpose,
    )

    HistoryService.save(
        db=db,
        user_id=current_user.id,
        tool="Email",
        prompt=request.purpose,
        response=result,
    )

    return AIResult(
        title=request.purpose,
        result=result,
    )


@router.post("/instagram", response_model=AIResult)
def instagram(
    request: TopicRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    result = gemini.generate_from_template(
        INSTAGRAM_PROMPT,
        topic=request.topic,
    )

    HistoryService.save(
        db=db,
        user_id=current_user.id,
        tool="Instagram",
        prompt=request.topic,
        response=result,
    )

    return AIResult(
        title=request.topic,
        result=result,
    )


@router.post("/youtube", response_model=AIResult)
def youtube(
    request: TopicRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    result = gemini.generate_from_template(
        YOUTUBE_PROMPT,
        topic=request.topic,
    )

    HistoryService.save(
        db=db,
        user_id=current_user.id,
        tool="YouTube",
        prompt=request.topic,
        response=result,
    )

    return AIResult(
        title=request.topic,
        result=result,
    )


@router.post("/seo", response_model=AIResult)
def seo(
    request: TopicRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    result = gemini.generate_from_template(
        SEO_PROMPT,
        topic=request.topic,
    )

    HistoryService.save(
        db=db,
        user_id=current_user.id,
        tool="SEO",
        prompt=request.topic,
        response=result,
    )

    return AIResult(
        title=request.topic,
        result=result,
    )


@router.post("/ideas", response_model=AIResult)
def ideas(
    request: TopicRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    result = gemini.generate_from_template(
        IDEAS_PROMPT,
        topic=request.topic,
    )

    HistoryService.save(
        db=db,
        user_id=current_user.id,
        tool="Ideas",
        prompt=request.topic,
        response=result,
    )

    return AIResult(
        title=request.topic,
        result=result,
    )