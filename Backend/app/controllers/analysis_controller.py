from fastapi import UploadFile, Form
from app.services.parser_service import ParserService
from app.services.preprocessing_service import PreprocessingService
from app.services.skill_extractor import SkillExtractor
from app.services.matcher_service import MatcherService
from app.services.scoring_service import ScoringService
from app.utils.file_handler import save_upload_file, delete_file
import os

class AnalysisController:
    def __init__(self):
        self.skill_extractor = SkillExtractor()
        self.matcher_service = MatcherService()
        self.scoring_service = ScoringService()

    async def analyze_resume(self, file: UploadFile, job_description: str):
        file_path = save_upload_file(file)
        try:
            # 1. Parse Resume
            resume_text = ParserService.extract_text(file_path)
            
            # 2. Extract Skills from Resume
            resume_skills = self.skill_extractor.extract_skills(resume_text)
            
            # 3. Extract Skills from Job Description
            jd_skills = self.skill_extractor.extract_skills(job_description)
            
            # 4. Matching Algorithm
            match_results = self.matcher_service.match_skills(resume_skills, jd_skills)
            
            # 5. Scoring Logic
            score = self.scoring_service.calculate_score(
                match_results["match_percentage"], 
                resume_text, 
                resume_skills
            )
            
            return {
                "match_percentage": match_results["match_percentage"],
                "matched_skills": match_results["matched_skills"],
                "missing_skills": match_results["missing_skills"],
                "score": score
            }
        finally:
            # Clean up: delete temporary file
            delete_file(file_path)
