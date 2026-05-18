from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class AnalysisTaskBase(BaseModel):
    file_path: str
    platform: str

class AnalysisTaskCreate(AnalysisTaskBase):
    pass

class AnalysisTask(AnalysisTaskBase):
    id: str
    bugcheck_code: Optional[str] = None
    possible_cause: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class DiagnosticLogBase(BaseModel):
    timestamp: str
    message: str
    level: str
    source: str

class DiagnosticLog(DiagnosticLogBase):
    id: int
    task_id: str

    class Config:
        from_attributes = True

class DecodeRequest(BaseModel):
    value: str
    platform: str # "amd" or "intel"
