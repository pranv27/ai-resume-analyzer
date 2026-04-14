from pydantic import BaseModel
from typing import List

class AnalysisResponse(BaseModel):
    match_percentage: float
    matched_skills: List[str]
    missing_skills: List[str]
    score: float
