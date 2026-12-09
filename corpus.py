
from collections import Counter
import re


def analyze_corpus(text: str, top_n: int = 10):
    """
    Analyse a text corpus using word frequencies
    and consecutive n-gram extraction.
    """

    # Extract lowercase words from the original text
    words = re.findall(r"\b[a-zA-Z]+\b", text.lower())

    # Common English stopwords
    stopwords = {
        "the", "is", "are", "am", "a", "an", "and",
        "or", "but", "in", "on", "at", "to", "of",
        "for", "with", "this", "that", "it", "be",
        "was", "were", "by", "as", "from"
    }

    # Remove stopwords for word-frequency analysis
    filtered_words = [
        word for word in words
        if word not in stopwords
    ]

    # Calculate word frequency
    frequency = Counter(filtered_words)

    # Extract n-grams
    ngram_results = {}

    for n in [1, 2, 3]:

        # Unigrams use filtered words
        # Bigrams and trigrams use original consecutive words
        source_words = filtered_words if n == 1 else words

        ngram_counts = Counter(
            tuple(source_words[i:i + n])
            for i in range(len(source_words) - n + 1)
        )

        # Convert tuples into readable strings
        ngram_results[f"{n}-grams"] = [
            {
                "term": " ".join(term),
                "count": count
            }
            for term, count in ngram_counts.most_common(top_n)
        ]

    return {
        "total_words": len(words),
        "filtered_words": len(filtered_words),
        "unique_words": len(set(filtered_words)),
        "top_words": [
            {
                "word": word,
                "count": count
            }
            for word, count in frequency.most_common(top_n)
        ],
        "ngrams": ngram_results
    }
