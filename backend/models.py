from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey
from sqlalchemy.sql import func
from backend.database import Base

class AnalysisTask(Base):
    __tablename__ = "analysis_tasks"

    id = Column(String, primary_key=True, index=True) # UUID
    file_path = Column(String, nullable=False)
    platform = Column(String, nullable=False) # AMD or Intel
    bugcheck_code = Column(String)
    possible_cause = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class DiagnosticLog(Base):
    __tablename__ = "diagnostic_logs"

    id = Column(Integer, primary_key=True, index=True)
    task_id = Column(String, ForeignKey("analysis_tasks.id"))
    timestamp = Column(String) # For timeline alignment
    source = Column(String) # BIOS, OS, etc.
    message = Column(Text)
    level = Column(String)

class ParsingTemplate(Base):
    __tablename__ = "parsing_templates"

    id = Column(Integer, primary_key=True, index=True)
    version_name = Column(String, unique=True, nullable=False)
    regex_pattern = Column(Text, nullable=False)
    highlight_keys = Column(Text) # JSON string
