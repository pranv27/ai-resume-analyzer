# 🚀 AI Resume Analyzer Backend (FastAPI + ML)

## 📌 Project Overview
Build a scalable backend for an AI Resume Analyzer system.

The system should:
- Accept resume uploads (PDF/DOCX)
- Extract and process resume text
- Extract skills from resume
- Compare with job description
- Return:
  - Match percentage
  - Matched skills
  - Missing skills
  - Resume score

---

## 🧱 Tech Stack
- FastAPI (Backend Framework)
- Python
- pdfplumber / docx2txt (Resume parsing)
- NLTK or spaCy (Text preprocessing)
- Scikit-learn (optional for advanced similarity)
- Uvicorn (server)

---

## 📁 Folder Structure

Create the project with the following modular structure:

backend/
│
├── app/
│   ├── main.py
│   │
│   ├── routes/
│   │   ├── resume_routes.py
│   │   ├── analysis_routes.py
│   │
│   ├── controllers/
│   │   ├── resume_controller.py
│   │   ├── analysis_controller.py
│   │
│   ├── services/
│   │   ├── parser_service.py
│   │   ├── preprocessing_service.py
│   │   ├── skill_extractor.py
│   │   ├── matcher_service.py
│   │   ├── scoring_service.py
│   │
│   ├── schemas/
│   │   ├── request_schema.py
│   │   ├── response_schema.py
│   │
│   ├── utils/
│   │   ├── file_handler.py
│   │   ├── text_cleaner.py
│   │
│   └── core/
│       ├── config.py
│
├── data/
│   ├── skills.json
│
├── requirements.txt
└── README.md

---

## 🔌 API REQUIREMENTS

### 1. Upload Resume API
POST /upload-resume

- Accept file (PDF/DOCX)
- Save temporarily
- Return file path or ID

---

### 2. Analyze Resume API
POST /analyze

Input:
- resume file
- job_description (string)

Output:
{
  "match_percentage": number,
  "matched_skills": [],
  "missing_skills": [],
  "score": number
}

---

### 3. Health Check
GET /health

Return:
{
  "status": "ok"
}

---

## ⚙️ FUNCTIONAL REQUIREMENTS

### 1. Resume Parsing
- Extract text from PDF using pdfplumber
- Extract text from DOCX using docx2txt

---

### 2. Text Preprocessing
- Convert to lowercase
- Remove special characters
- Remove stopwords

---

### 3. Skill Extraction
- Load skills from data/skills.json
- Match skills with resume text
- Return list of detected skills

---

### 4. Job Description Processing
- Extract skills from job description using same method

---

### 5. Matching Algorithm

Match Percentage =
(Number of matched skills / Total job description skills) * 100

---

### 6. Missing Skills Detection
missing_skills = jd_skills - resume_skills

---

### 7. Resume Scoring Logic

Score out of 100 based on:
- Skill match (50%)
- Projects/experience keywords (20%)
- Resume completeness (20%)
- Formatting/basic checks (10%)

---

## 🧠 OPTIONAL (ADVANCED FEATURE)

- Add TF-IDF vectorization
- Use cosine similarity for better matching

---

## 📦 REQUIREMENTS.TXT

Include:
fastapi
uvicorn
pandas
numpy
scikit-learn
nltk
spacy
pdfplumber
python-multipart
docx2txt

---

## 🧪 TESTING

- Ensure APIs can be tested via Swagger UI
- Add sample request/response

---

## ⚡ CODE REQUIREMENTS

- Use clean, modular architecture
- Separate routes, controllers, services
- Add proper comments
- Handle errors (invalid file, empty input)
- Use async functions where needed

---

## 🎯 OUTPUT EXPECTATION

Generate a fully working FastAPI backend project with:
- Proper folder structure
- Working APIs
- Resume parsing logic
- Skill extraction logic
- Matching and scoring system
- Ready to run with uvicorn

Command to run:
uvicorn app.main:app --reload