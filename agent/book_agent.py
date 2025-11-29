import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    print("❌ GOOGLE_API_KEY missing in .env — LLM calls will fail.")

_client = None
try:
    _client = genai.Client(api_key=API_KEY)
    print("✅ genai client initialized")
except Exception as e:
    print("❌ genai client init failed:", e)
    _client = None


_DEFAULT_MODEL = "gemini-2.0-flash" 

def generate_book_response(mood: str) -> str:
    """
    Return a text response (recommendations + summaries) for the provided mood.
    If the LLM or client isn't available, return a helpful error string.
    """
    if _client is None:
        return "[LLM unavailable — set GOOGLE_API_KEY and install/initialize google-genai]"

    prompt = f"""
You are an AI Book Recommendation Agent.

User mood: {mood}

Task:
1) Recommend up to 5 books suitable for the user's mood.
2) For each book include:
   - Title
   - Author
   - Short (2-4 line) summary
   - Why it's good for this mood

Keep the output readable and use bullets or short paragraphs.
"""

    try:
        resp = _client.models.generate_content(
            model=_DEFAULT_MODEL,
            contents=prompt
        )
       
        text = getattr(resp, "text", None) or getattr(resp, "output_text", None) or str(resp)
        return text
    except Exception as e:
 
        return f"Error calling LLM: {e}"

import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    print("❌ GOOGLE_API_KEY missing in .env — LLM calls will fail.")


_client = None
try:
    _client = genai.Client(api_key=API_KEY)
    print("✅ genai client initialized")
except Exception as e:
    print("❌ genai client init failed:", e)
    _client = None


_DEFAULT_MODEL = "gemini-2.0-flash"  


def generate_book_response(mood: str, genre: str = "") -> str:
    """
    Return book recommendations based on mood + optional genre filter.
    """

    if _client is None:
        return "[LLM unavailable — set GOOGLE_API_KEY and install/initialize google-genai]"

    prompt = f"""
You are an AI Book Recommendation Agent.

User mood: {mood}
Preferred genre: {genre if genre else "Any"}

Task:
1) Recommend up to 5 books matching the user's mood and (if provided) genre.
2) For each book include:
   - Title
   - Author
   - Genre
   - Short (2–4 line) summary
   - Why it's good for this mood

Keep the output readable with bullets or short paragraphs.
"""

    try:
        resp = _client.models.generate_content(
            model=_DEFAULT_MODEL,
            contents=prompt
        )

        text = getattr(resp, "text", None) or getattr(resp, "output_text", None) or str(resp)
        return text

    except Exception as e:
        return f"Error calling LLM: {e}"


