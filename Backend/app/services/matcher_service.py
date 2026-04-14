class MatcherService:
    @staticmethod
    def match_skills(resume_skills: list, jd_skills: list) -> dict:
        resume_skills_set = set(s.lower() for s in resume_skills)
        jd_skills_set = set(s.lower() for s in jd_skills)
        
        matched_skills = list(resume_skills_set.intersection(jd_skills_set))
        missing_skills = list(jd_skills_set.difference(resume_skills_set))
        
        # Original case for output
        # Re-map lower to original case
        # For simplicity, we'll just return lowercase or a capitalized version
        
        match_percentage = 0
        if jd_skills_set:
            match_percentage = (len(matched_skills) / len(jd_skills_set)) * 100
        
        return {
            "match_percentage": round(match_percentage, 2),
            "matched_skills": [s.capitalize() for s in matched_skills],
            "missing_skills": [s.capitalize() for s in missing_skills]
        }
