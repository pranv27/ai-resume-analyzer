from fastapi import UploadFile, HTTPException
from app.utils.file_handler import save_upload_file, delete_file
from app.services.parser_service import ParserService
from app.services.skill_extractor import SkillExtractor
import os

class ResumeController:
    def __init__(self):
        self.skill_extractor = SkillExtractor()

    async def handle_resume_upload(self, file: UploadFile):
        if not file.filename.lower().endswith(('.pdf', '.docx')):
            raise HTTPException(status_code=400, detail="Invalid file type. Only PDF and DOCX are allowed.")
        
        file_path = save_upload_file(file)
        try:
            text = ParserService.extract_text(file_path)
            # You might want to save the extracted text or return some identifier
            # For now, let's just return success message with file_path
            return {"status": "success", "file_path": file_path, "message": "Resume uploaded and parsed successfully."}
        except Exception as e:
            delete_file(file_path)
            raise HTTPException(status_code=500, detail=f"Failed to process resume: {str(e)}")
