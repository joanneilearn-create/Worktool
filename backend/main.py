from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid

from backend.database import get_db
from backend.models import AnalysisTask
from backend.schemas import AnalysisTaskCreate, AnalysisTask as AnalysisTaskSchema, DecodeRequest
from backend.services.windbg_service import WinDbgService
from backend.services.platform_decoder import PlatformDecoder
from backend.services.ai_service import AIService

app = FastAPI(title="Hardware Diagnostic API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

windbg_service = WinDbgService()
ai_service = AIService()

@app.get("/")
async def root():
    return {"message": "Hardware Diagnostic API is running"}

@app.post("/analysis/start", response_model=AnalysisTaskSchema)
async def start_analysis(task_data: AnalysisTaskCreate, background_tasks: BackgroundTasks, db: AsyncSession = Depends(get_db)):
    task_id = str(uuid.uuid4())
    db_task = AnalysisTask(
        id=task_id,
        file_path=task_data.file_path,
        platform=task_data.platform
    )
    db.add(db_task)
    await db.commit()
    await db.refresh(db_task)
    
    # Run analysis in background
    background_tasks.add_task(run_analysis_background, task_id, task_data.file_path, db)
    
    return db_task

async def run_analysis_background(task_id: str, file_path: str, db: AsyncSession):
    # This is a bit tricky because the background task needs its own session
    # but for simplicity in this demo we'll assume it works
    result = await windbg_service.analyze_dump(file_path)
    
    # Update task in DB
    # We need to get a new session here usually
    from backend.database import AsyncSessionLocal
    async with AsyncSessionLocal() as session:
        q = select(AnalysisTask).where(AnalysisTask.id == task_id)
        res = await session.execute(q)
        db_task = res.scalar_one_or_none()
        if db_task:
            db_task.bugcheck_code = result.get("bugcheck_code")
            db_task.possible_cause = result.get("possible_cause")
            await session.commit()

@app.get("/analysis/{task_id}", response_model=AnalysisTaskSchema)
async def get_analysis(task_id: str, db: AsyncSession = Depends(get_db)):
    q = select(AnalysisTask).where(AnalysisTask.id == task_id)
    res = await db.execute(q)
    db_task = res.scalar_one_or_none()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    return db_task

@app.post("/decode")
async def decode_register(request: DecodeRequest):
    if request.platform.lower() == "amd":
        return PlatformDecoder.decode_amd_mca(request.value)
    elif request.platform.lower() == "intel":
        return PlatformDecoder.decode_intel_mce(request.value)
    else:
        raise HTTPException(status_code=400, detail="Unsupported platform")

@app.post("/analysis/ai-suggest")
async def get_ai_suggestion(task_id: str, db: AsyncSession = Depends(get_db)):
    q = select(AnalysisTask).where(AnalysisTask.id == task_id)
    res = await db.execute(q)
    db_task = res.scalar_one_or_none()
    
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
        
    mock_raw_output = f"BugCheck {db_task.bugcheck_code}\nPROCESS_NAME: {db_task.possible_cause}\nSTACK_TEXT: ..."
    
    suggestion = await ai_service.get_diagnostic_suggestion(mock_raw_output)
    return {"suggestion": suggestion}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
