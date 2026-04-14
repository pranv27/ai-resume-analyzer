import pdfplumber
import docx2txt
import os

class ParserService:
    @staticmethod
    def extract_text(file_path: str) -> str:
        extension = os.path.splitext(file_path)[1].lower()
        if extension == '.pdf':
            return ParserService._extract_from_pdf(file_path)
        elif extension == '.docx':
            return ParserService._extract_from_docx(file_path)
        else:
            raise ValueError(f"Unsupported file format: {extension}")

    @staticmethod
    def _extract_from_pdf(file_path: str) -> str:
        text = ""
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                text += page.extract_text() or ""
        return text

    @staticmethod
    def _extract_from_docx(file_path: str) -> str:
        return docx2txt.process(file_path)
