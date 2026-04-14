# 🚀 AI Resume Analyzer Backend (FastAPI + ML)

This project provides a scalable backend for an AI Resume Analyzer system, built with FastAPI. It extracts text and skills from PDF/DOCX resumes and compares them with job descriptions to provide matching scores and insights.

## 📌 Features
- **Resume Upload:** Supports PDF and DOCX formats.
- **Skill Extraction:** Automatically identifies tech skills using a comprehensive pre-defined list.
- **Job Matching:** Calculates a match percentage based on skills found in both the resume and the job description.
- **Scoring System:** Evaluates resumes based on skill match, experience keywords, and overall completeness.
- **Modular Architecture:** Clean separation of concerns with dedicated layers for routes, controllers, services, and schemas.

## 🧱 Tech Stack
- **Framework:** [FastAPI](https://fastapi.tiangolo.com/)
- **Parsing:** `pdfplumber`, `docx2txt`
- **NLP:** `NLTK`, `spaCy`
- **Data Manipulation:** `pandas`, `numpy`
- **Similarity (Optional):** `scikit-learn`
- **Server:** `uvicorn`

## 📁 Project Structure
```text
backend/
├── app/
│   ├── main.py               # Application entry point
│   ├── routes/               # API route definitions
│   ├── controllers/          # Business logic orchestration
│   ├── services/             # Core functional logic (parsing, extraction, matching)
│   ├── schemas/              # Pydantic models for request/response validation
│   ├── utils/                # Helper functions (file handling, cleaning)
│   └── core/                 # Configuration and core settings
├── data/
│   └── skills.json           # Pre-defined list of skills for extraction
├── requirements.txt          # Python dependencies
└── README.md                 # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Python 3.8 or higher
- `pip` (Python package manager)

### Installation
1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd backend
    ```

2.  **Create a virtual environment:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```

3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Download NLTK resources (if required by preprocessing):**
    ```python
    import nltk
    nltk.download('stopwords')
    nltk.download('punkt')
    ```

### Running the Server
Run the FastAPI application using `uvicorn`:
```bash
uvicorn app.main:app --reload
```
The server will be available at `http://127.0.0.1:8000`.

### API Documentation
Once the server is running, you can access the interactive API docs at:
- **Swagger UI:** `http://127.0.0.1:8000/docs`
- **ReDoc:** `http://127.0.0.1:8000/redoc`

## 🔌 API Endpoints

### 1. Health Check
- **GET** `/health`
- **Response:** `{"status": "ok"}`

### 2. Upload Resume
- **POST** `/upload-resume`
- **Input:** File (PDF or DOCX)
- **Description:** Temporarily saves the resume and returns its path or ID.

### 3. Analyze Resume
- **POST** `/analyze`
- **Input:** `resume_file` (PDF/DOCX), `job_description` (string)
- **Output:**
  ```json
  {
    "match_percentage": 85.0,
    "matched_skills": ["Python", "FastAPI", "SQL"],
    "missing_skills": ["Docker", "AWS"],
    "score": 78
  }
  ```

## ⚙️ Functional Logic
- **Parsing:** Text is extracted using `pdfplumber` for PDF and `docx2txt` for DOCX.
- **Preprocessing:** Text is cleaned (lowercased, special characters removed, stopwords filtered).
- **Extraction:** Skills are matched against the `data/skills.json` dataset using tokenization.
- **Matching:** Calculates how many job description skills are present in the resume.
- **Scoring:** Weighted average of skill match, experience keywords, and structural completeness.
