# LinguaLab – Natural Language Processing Workspace

**LinguaLab** is a web-based Natural Language Processing (NLP) toolkit developed using Python, FastAPI, spaCy, and Sentence Transformers. It provides an interactive workspace to analyse, process, and understand natural language text through multiple NLP techniques.

The application combines traditional NLP methods with modern semantic analysis and presents the results through a clean, interactive dashboard.

---

## 1. Project Overview

Natural Language Processing enables computers to understand, interpret, and analyse human language.

LinguaLab aims to demonstrate important NLP techniques through a single web application. Users can enter text and perform different types of linguistic analysis, including tokenisation, lemmatisation, grammatical analysis, corpus statistics, language detection, and semantic similarity comparison.

## 2. Key Features

### 2.1 Text Preprocessing
- Text cleaning and normalisation.
- Sentence segmentation.
- Tokenisation.
- Lemmatization.
- Part-of-speech identification.
- Stopword detection.
- Unique lemma counting.

### 2.2 Grammar Analysis
- Part-of-Speech (POS) tagging.
- Detailed grammatical tag descriptions.
- Dependency parsing.
- Morphological feature extraction.
- Sentence-level analysis and root selection.
- Named Entity Recognition (NER).
- Custom entity recognition rules.
- Currency entity recognition, including INR, Rs., and ₹ formats.

### 2.3 Corpus Analysis
- Total word counting.
- Stopword filtering.
- Unique word analysis.
- Word frequency calculation.
- Unigram, bigram, and trigram analysis.
- Visualisation of word frequencies and distributions.

### 2.4 Language Detection
- Automatic language identification.
- Language code detection.
- Confidence score calculation.

### 2.5 Semantic Similarity
- Comparison of two text documents.
- Contextual sentence embeddings.
- Pretrained Sentence Transformer model.
- Cosine similarity calculation.
- Similarity score and percentage.

**Semantic model:** `sentence-transformers/all-MiniLM-L6-v2`

## 3. Technology Stack

| Component | Technology |
|---|---|
| Programming Language | Python |
| Frontend | HTML, CSS, JavaScript |
| Backend Framework | FastAPI |
| NLP Processing | spaCy |
| English NLP Model | en_core_web_md |
| Semantic Analysis | Sentence Transformers |
| Embedding Model | all-MiniLM-L6-v2 |
| Machine Learning | Scikit-learn |
| Numerical Processing | NumPy |
| Data Analysis | Pandas |
| Visualisation | Chart.js, Matplotlib |
| Language Detection | Langdetect |
| API Server | Uvicorn |

## 4. Project Architecture

LinguaLab follows a modular architecture that separates the frontend, backend API, and NLP processing services.

```text
LinguaLab/
│
├── app/
│   ├── main.py
│   │
│   ├── routes/
│   │   └── analysis.py
│   │
│   └── services/
│       ├── preprocessing.py
│       ├── grammar.py
│       ├── corpus.py
│       ├── semantics.py
│       └── language_detection.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── requirements.txt
├── README.md
└── .venv/
```

### Architecture Explanation

1. **Frontend:** Accepts text input and displays analysis results through the dashboard.
2. **FastAPI Backend:** Receives frontend requests and routes them to the appropriate NLP service.
3. **NLP Services:** Perform preprocessing, grammar analysis, corpus analysis, language detection, and semantic comparison.
4. **Response Generation:** Returns structured JSON responses to the frontend.
5. **Visualisation:** Displays the results through tables, statistics, and interactive charts.

## 5. Installation and Setup

### Prerequisites

- Python 3.12
- pip package manager
- Visual Studio Code
- Internet connection for installing dependencies and downloading pretrained models.

### Step 1: Clone the Repository

```bash
git clone https://github.com/UR-Rohan/LinguaLab.git
cd LinguaLab
```

Alternatively, open the downloaded project folder in Visual Studio Code.

### Step 2: Create a Virtual Environment

```bash
python3 -m venv .venv
```

### Step 3: Activate the Virtual Environment

**macOS / Linux:**

```bash
source .venv/bin/activate
```

**Windows:**

```bash
.venv\Scripts\activate
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

The spaCy English medium model is included in the requirements file.

### Step 5: Run the Application

From the project root directory, execute:

```bash
uvicorn app.main:app --reload
```

### Step 6: Open the Application

Open your browser and visit:

**Application:** http://127.0.0.1:8000

**API Documentation:** http://127.0.0.1:8000/docs

Keep the terminal running while using the application.

## 6. API Endpoints

The application provides the following analysis endpoints:

| HTTP Method | Endpoint | Function |
|---|---|---|
| POST | `/api/preprocess` | Text preprocessing |
| POST | `/api/grammar` | Grammar analysis |
| POST | `/api/corpus` | Corpus analysis |
| POST | `/api/language` | Language detection |
| POST | `/api/similarity` | Semantic similarity |

The FastAPI Swagger interface at `/docs` can be used to explore and test the available endpoints.

## 7. Semantic Similarity Methodology

LinguaLab uses the pretrained Sentence Transformer model `all-MiniLM-L6-v2` to generate contextual embeddings for two input texts.

The resulting embeddings are compared using cosine similarity.

The cosine similarity formula is:

\[
\text{Similarity}(A,B)=
\frac{A\cdot B}{\|A\|\|B\|}
\]

The similarity result is converted into a percentage for easier interpretation.

Unlike basic word-frequency comparison, sentence embeddings help capture contextual and semantic relationships between text inputs.

## 8. How to Use LinguaLab

1. Start the FastAPI server.
2. Open the LinguaLab dashboard.
3. Enter or paste text into the input area.
4. Select the desired NLP analysis module.
5. View the generated results.
6. For semantic similarity, enter two separate texts and select Compare Similarity.
7. Review the similarity score and percentage.

## 9. Advantages

- Multiple NLP techniques integrated into one application.
- Modular backend architecture.
- Interactive and user-friendly dashboard.
- Contextual semantic similarity analysis.
- Visual representation of corpus statistics.
- Custom named entity recognition rules.
- API-based communication between frontend and backend.

## 10. Future Enhancements

- Support for additional languages.
- Advanced grammar correction.
- Sentiment analysis.
- Text summarisation.
- Keyword extraction.
- Named entity visualisation.
- Document upload and analysis.
- Exporting analysis results as PDF or CSV.

## 11. Conclusion

LinguaLab demonstrates how different Natural Language Processing techniques can be integrated into a single web-based application.

By combining spaCy, FastAPI, Scikit-learn, and Sentence Transformers, the project provides practical demonstrations of linguistic analysis, statistical text processing, language identification, and semantic similarity.

The project offers a modular foundation for exploring and extending NLP applications.

---

**Project:** LinguaLab – Natural Language Processing Workspace  
**Version:** 1.0  
**Category:** Natural Language Processing (NLP)  
**Backend:** Python and FastAPI  
**Frontend:** HTML, CSS and JavaScript