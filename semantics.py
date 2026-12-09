
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity


# Load pretrained semantic embedding model
model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2"
)


def compare_texts(text1: str, text2: str):
    """
    Compare two text documents using Sentence Transformers
    and cosine similarity.

    Generates contextual sentence embeddings rather
    than relying only on matching words.
    """

    if not text1 or not text1.strip():
        raise ValueError("First text must contain some content.")

    if not text2 or not text2.strip():
        raise ValueError("Second text must contain some content.")

    # Generate semantic embeddings
    embeddings = model.encode(
        [text1, text2],
        convert_to_numpy=True,
        normalize_embeddings=True
    )

    # Calculate cosine similarity
    similarity = cosine_similarity(
        embeddings[0:1],
        embeddings[1:2]
    )[0][0]

    # Keep score within valid percentage range
    similarity = max(0.0, min(1.0, float(similarity)))

    return {
        "similarity_score": round(similarity, 4),
        "similarity_percentage": round(similarity * 100, 2),
        "method": "Sentence Transformers (all-MiniLM-L6-v2) with Cosine Similarity"
    }
