from fastapi import APIRouter, UploadFile, File
from app.controllers.resume_controller import ResumeController

router = APIRouter()
resume_controller = ResumeController()

@router.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):
    return await resume_controller.handle_resume_upload(file)
