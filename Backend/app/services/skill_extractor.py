import json
import re
from app.core.config import settings

class SkillExtractor:
    def __init__(self):
        with open(settings.SKILLS_FILE_PATH, 'r') as f:
            data = json.load(f)
            self.skills_list = [skill.lower() for skill in data['skills']]

    def extract_skills(self, text: str) -> list:
        found_skills = set()
        text = text.lower()
        
        # Word-based matching for better accuracy (to avoid partial matches like 'Go' in 'Google')
        # Use regex to find skills as whole words or with certain special characters
        for skill in self.skills_list:
            # Prepare regex pattern to match skill as a whole word, accounting for characters like +, #
            # Escape skill for regex
            escaped_skill = re.escape(skill)
            pattern = rf'\b{escaped_skill}\b'
            
            # Handle special cases like C++, C#, .NET manually or with broad word boundaries
            if skill in ['c++', 'c#', '.net']:
                # For these, we might want to check if they are surrounded by spaces or at boundaries
                if re.search(rf'(^|\s|[,;/]){escaped_skill}(\s|[,;/]|$)', text):
                    found_skills.add(skill.capitalize() if skill != 'c++' and skill != 'c#' else skill.upper())
            elif re.search(pattern, text):
                # Proper capitalization for common skills
                # In skills.json, I can make them properly capitalized. 
                # For now, just return as found.
                found_skills.add(skill.capitalize())
        
        return sorted(list(found_skills))
