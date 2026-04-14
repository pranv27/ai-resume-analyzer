from fastapi import APIRouter, UploadFile, File, Form
from app.controllers.analysis_controller import AnalysisController
from app.schemas.response_schema import AnalysisResponse

router = APIRouter()
analysis_controller = AnalysisController()

@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):
    result = await analysis_controller.analyze_resume(file, job_description)
    return result
