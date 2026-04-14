from pydantic import BaseModel

class AnalysisRequest(BaseModel):
    job_description: str
