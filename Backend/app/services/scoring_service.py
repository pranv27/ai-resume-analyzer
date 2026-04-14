import re

class ScoringService:
    @staticmethod
    def calculate_score(match_percentage: float, resume_text: str, resume_skills: list) -> float:
        # Score out of 100
        # Skill match (50%)
        skill_score = (match_percentage / 100) * 50
        
        # Projects/experience keywords (20%)
        # Let's check for keywords like 'experience', 'project', 'work', 'intern'
        experience_keywords = ['experience', 'work', 'intern', 'professional', 'employment', 'projects', 'achievements', 'responsibilities']
        found_exp_keywords = [kw for kw in experience_keywords if kw in resume_text.lower()]
        experience_score = (len(found_exp_keywords) / len(experience_keywords)) * 20
        
        # Resume completeness (20%)
        # Check for sections like 'education', 'contact', 'summary/objective', 'skills'
        completeness_keywords = ['education', 'contact', 'email', 'phone', 'summary', 'objective', 'skills', 'profile', 'links', 'github', 'linkedin']
        found_comp_keywords = [kw for kw in completeness_keywords if kw in resume_text.lower()]
        completeness_score = (len(found_comp_keywords) / len(completeness_keywords)) * 20
        
        # Formatting/basic checks (10%)
        # Basic check: length, no excessive special chars
        formatting_score = 10
        if len(resume_text) < 200: formatting_score -= 5
        # More checks could be added
        
        total_score = skill_score + experience_score + completeness_score + formatting_score
        return round(min(total_score, 100.0), 2)
