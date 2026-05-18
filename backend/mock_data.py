import asyncio
import uuid
from datetime import datetime
from backend.database import AsyncSessionLocal, engine
from backend.models import AnalysisTask, DiagnosticLog

async def inject_mock_data():
    async with AsyncSessionLocal() as session:
        # 1. Create a mock Analysis Task
        task_id = str(uuid.uuid4())
        mock_task = AnalysisTask(
            id=task_id,
            file_path="C:\\Windows\\Minidump\\MEMORY_CORRUPTION.dmp",
            platform="AMD",
            bugcheck_code="124",
            possible_cause="AuthenticAMD.sys (Memory Controller Error)",
            created_at=datetime.now()
        )
        session.add(mock_task)
        
        # 2. Create mock logs for timeline
        logs = [
            DiagnosticLog(task_id=task_id, timestamp="T-120ms", source="BIOS", message="Power state transition: S5 -> S0", level="INFO"),
            DiagnosticLog(task_id=task_id, timestamp="T-80ms", source="BIOS", message="DRAM initialization started", level="INFO"),
            DiagnosticLog(task_id=task_id, timestamp="T-15ms", source="BIOS", message="MCA Error Detected in Bank 4", level="ERROR"),
            DiagnosticLog(task_id=task_id, timestamp="T+0ms", source="OS", message="WHEA: Uncorrectable hardware error (0x124)", level="CRITICAL"),
        ]
        session.add_all(logs)
        
        await session.commit()
        print(f"成功注入模擬數據！任務 ID: {task_id}")

if __name__ == "__main__":
    asyncio.run(inject_mock_data())
