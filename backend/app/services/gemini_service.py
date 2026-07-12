import google.generativeai as genai

from app.core.config import settings

genai.configure(api_key=settings.GEMINI_API_KEY)


class GeminiService:

    def __init__(self):
        self.model = genai.GenerativeModel("gemini-flash-latest")

    def generate(self, prompt: str) -> str:
        try:
            response = self.model.generate_content(prompt)

            if hasattr(response, "text") and response.text:
                return response.text

            return "No response generated."

        except Exception as e:
            raise Exception(f"Gemini Error: {str(e)}")

    def generate_from_template(self, template: str, **kwargs):

        prompt = template.format(**kwargs)

        return self.generate(prompt)