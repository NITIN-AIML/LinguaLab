
import re
import spacy


# ==========================================
# LOAD ENGLISH NLP MODEL
# ==========================================

nlp = spacy.load("en_core_web_md")


# ==========================================
# CUSTOM ENTITY RULES
# ==========================================

if "entity_ruler" not in nlp.pipe_names:

    ruler = nlp.add_pipe(
        "entity_ruler",
        before="ner",
        config={"overwrite_ents": True}
    )

    ruler.add_patterns([
        {"label": "PERSON", "pattern": "Rohan"},
        {"label": "ORG", "pattern": "NorthCap University"},
        {"label": "GPE", "pattern": "Gurgaon"},
        {"label": "FIELD", "pattern": "Artificial Intelligence"}
    ])


# ==========================================
# CURRENCY RECOGNITION
# ==========================================


CURRENCY_PATTERN = re.compile(
    r"(?<!\w)(?:"
    # Currency symbol or code before amount
    r"(?:₹|Rs\.?|INR)\s*\d+(?:,\d{3})*(?:\.\d+)?"
    r"|"
    # Currency name or code after amount
    r"\d+(?:,\d{3})*(?:\.\d+)?\s*(?:rupees?|INR|Rs\.?)"
    r")(?!\w)",
    re.IGNORECASE
)


def detect_currency_entities(text):

    entities = []

    for match in CURRENCY_PATTERN.finditer(text):

        entities.append({
            "text": match.group().strip(),
            "label": "MONEY",
            "description": "Monetary value",
            "start": match.start(),
            "end": match.end()
        })

    return entities


# ==========================================
# ENTITY DESCRIPTIONS
# ==========================================

def get_entity_description(label):

    custom_descriptions = {
        "FIELD": "Field of study or technical discipline",
        "MONEY": "Monetary value"
    }

    return (
        custom_descriptions.get(label)
        or spacy.explain(label)
        or label
    )


# ==========================================
# MORPHOLOGICAL FEATURES
# ==========================================

def get_morphology(token):

    return {
        feature: values
        for feature, values in token.morph.to_dict().items()
    }


# ==========================================
# SENTENCE ROOT SELECTION
# ==========================================

def find_sentence_root(sentence):

    # First preference: actual dependency root if it is a verb
    root = next(
        (
            token for token in sentence
            if token.dep_ == "ROOT"
            and token.pos_ == "VERB"
        ),
        None
    )

    if root is not None:
        return root, "dependency_root"

    # Second preference: finite verbs
    root = next(
        (
            token for token in sentence
            if token.pos_ == "VERB"
            and token.tag_ in ("VB", "VBD", "VBP", "VBZ")
        ),
        None
    )

    if root is not None:
        return root, "verb_fallback"

    # Third preference: any verb
    root = next(
        (
            token for token in sentence
            if token.pos_ == "VERB"
        ),
        None
    )

    if root is not None:
        return root, "verb_fallback"

    # Final fallback: original dependency root
    root = next(
        (
            token for token in sentence
            if token.dep_ == "ROOT"
        ),
        None
    )

    return root, "dependency_fallback"


# ==========================================
# MAIN GRAMMAR ANALYSIS
# ==========================================

def analyze_grammar(text: str):

    """
    Analyse text using:

    - Part-of-Speech tagging
    - Grammar tag descriptions
    - Dependency parsing
    - Morphological analysis
    - Sentence segmentation
    - Sentence-level root identification
    - Named Entity Recognition
    - Custom currency recognition
    """

    if not text or not text.strip():

        return {
            "sentence": text,
            "sentences": [],
            "sentence_analysis": [],
            "grammar": [],
            "named_entities": [],
            "total_words": 0
        }

    doc = nlp(text)

    # --------------------------------------
    # PART OF SPEECH + DEPENDENCY ANALYSIS
    # --------------------------------------

    grammar_results = []

    for token in doc:

        if token.is_space or token.is_punct:
            continue

        grammar_results.append({

            "word": token.text,

            "part_of_speech": token.pos_,

            "grammar_tag": token.tag_,

            "description": (
                spacy.explain(token.tag_)
                or spacy.explain(token.pos_)
                or token.pos_
            ),

            "dependency": token.dep_,

            "dependency_description": (
                spacy.explain(token.dep_)
                or token.dep_
            ),

            "head": token.head.text,

            "morphology": get_morphology(token)
        })

    # --------------------------------------
    # SENTENCE SEGMENTATION
    # --------------------------------------

    sentences = [
        sentence.text.strip()
        for sentence in doc.sents
        if sentence.text.strip()
    ]

    # --------------------------------------
    # SENTENCE-LEVEL ANALYSIS
    # --------------------------------------

    sentence_analysis = []

    for sentence in doc.sents:

        root, selection_method = find_sentence_root(sentence)

        sentence_analysis.append({

            "text": sentence.text.strip(),

            "root_verb": root.text if root else None,

            "root_pos": root.pos_ if root else None,

            "dependency_root": next(
                (
                    token.text
                    for token in sentence
                    if token.dep_ == "ROOT"
                ),
                None
            ),

            "root_selection_method": selection_method
        })

    # --------------------------------------
    # NAMED ENTITY RECOGNITION
    # --------------------------------------

    entities = []

    for ent in doc.ents:

        entities.append({

            "text": ent.text,

            "label": ent.label_,

            "description": get_entity_description(ent.label_),

            "start": ent.start_char,

            "end": ent.end_char
        })

    # --------------------------------------
    # CURRENCY ENTITY RECOGNITION
    # --------------------------------------

    currency_entities = detect_currency_entities(text)

    for currency in currency_entities:

        # Remove overlapping entities
        entities = [
            entity for entity in entities
            if (
                entity["end"] <= currency["start"]
                or entity["start"] >= currency["end"]
            )
        ]

        entities.append(currency)

    entities.sort(key=lambda entity: entity["start"])

    # --------------------------------------
    # FINAL RESPONSE
    # --------------------------------------

    return {

        "sentence": text,

        "sentences": sentences,

        "sentence_analysis": sentence_analysis,

        "grammar": grammar_results,

        "named_entities": entities,

        "total_words": len(grammar_results)
    }
