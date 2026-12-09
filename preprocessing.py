
import re
import spacy


# Load English NLP model
nlp = spacy.load("en_core_web_md")

def preprocess_text(text: str):
    """
    Clean and preprocess natural language text using spaCy.

    Features:
    - Whitespace normalization
    - Sentence segmentation
    - Tokenization
    - Lemmatization
    - Part-of-speech tagging
    - Grammar tagging
    - Stopword identification
    - Number identification
    """

    # Handle empty input
    if not text or not text.strip():
        return {
            "original_text": text,
            "cleaned_text": "",
            "sentences": [],
            "tokens": [],
            "token_count": 0,
            "unique_words": 0
        }

    # Normalize whitespace without removing punctuation
    cleaned_text = re.sub(r"\s+", " ", text).strip()

    # Process text using spaCy
    doc = nlp(cleaned_text)

    tokens = []

    # Extract sentence information
    sentences = [
        sentence.text.strip()
        for sentence in doc.sents
        if sentence.text.strip()
    ]

    # Token-level analysis
    for token in doc:

        # Ignore punctuation and whitespace
        if token.is_punct or token.is_space:
            continue

        tokens.append({
            "word": token.text,
            "lemma": token.lemma_,
            "pos": token.pos_,
            "tag": token.tag_,
            "is_stopword": token.is_stop,
            "is_alpha": token.is_alpha,
            "is_number": token.like_num
        })

    # Count unique meaningful lemmas
    unique_lemmas = {
        token["lemma"].lower()
        for token in tokens
        if token["lemma"].strip()
    }

    return {
        "original_text": text,
        "cleaned_text": cleaned_text,
        "sentences": sentences,
        "tokens": tokens,
        "token_count": len(tokens),
        "unique_words": len(unique_lemmas)
    }
