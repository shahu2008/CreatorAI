from sqlalchemy.orm import Session

from app.models.ai_history import AIHistory


class HistoryService:

    @staticmethod
    def save(
        db: Session,
        user_id: int,
        tool: str,
        prompt: str,
        response: str,
    ):
        history = AIHistory(
            user_id=user_id,
            tool=tool,
            prompt=prompt,
            response=response,
        )

        db.add(history)
        db.commit()

        return history

    @staticmethod
    def get_user_history(
        db: Session,
        user_id: int,
    ):
        return (
            db.query(AIHistory)
            .filter(AIHistory.user_id == user_id)
            .order_by(AIHistory.created_at.desc())
            .all()
        )