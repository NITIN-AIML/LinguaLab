
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.preprocessing import preprocess_text
from app.services.grammar import analyze_grammar
from app.services.corpus import analyze_corpus
from app.services.semantics import compare_texts
from app.services.language_detection import detect_language

router = APIRouter(prefix="/api", tags=["NLP Analysis"])


class TextRequest(BaseModel):
    text: str


class CompareRequest(BaseModel):
    text1: str
    text2: str


@router.post("/preprocess")
def preprocess(request: TextRequest):
    return preprocess_text(request.text)


@router.post("/grammar")
def grammar(request: TextRequest):
    return analyze_grammar(request.text)


@router.post("/corpus")
def corpus(request: TextRequest):
    return analyze_corpus(request.text)


@router.post("/language")
def language(request: TextRequest):
    return detect_language(request.text)


@router.post("/similarity")
def similarity(request: CompareRequest):
    try:
        return compare_texts(request.text1, request.text2)
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))
