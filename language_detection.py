
from langdetect import detect, detect_langs, LangDetectException


def detect_language(text: str):
    """
    Detect the language of the given text.
    """

    if not text or len(text.strip()) < 3:
        return {
            "error": "Please enter at least 3 characters."
        }

    try:
        language = detect(text)
        probabilities = detect_langs(text)

        return {
            "language_code": language,
            "probabilities": [
                {
                    "language": str(item.lang),
                    "confidence": round(item.prob, 4)
                }
                for item in probabilities
            ]
        }

    except LangDetectException:
        return {
            "error": "Language could not be identified."
        }
