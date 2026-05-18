import pytest
import asyncio
from httpx import AsyncClient, ASGITransport
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from backend.main import app
from backend.database import Base, get_db

# 使用記憶體中的 SQLite 進行測試
TEST_DATABASE_URL = "sqlite+aiosqlite:///:memory:"

engine = create_async_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})
AsyncSessionLocal = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

@pytest.fixture(scope="session")
def event_loop():
    loop = asyncio.get_event_loop_policy().new_event_loop()
    yield loop
    loop.close()

@pytest.fixture(scope="module")
async def setup_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)

@pytest.fixture
async def db_session(setup_db):
    async with AsyncSessionLocal() as session:
        yield session

# 覆蓋 FastAPI 的 get_db 依賴
async def override_get_db():
    async with AsyncSessionLocal() as session:
        yield session

app.dependency_overrides[get_db] = override_get_db

@pytest.mark.asyncio
async def test_root():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Hardware Diagnostic API is running"}

@pytest.mark.asyncio
async def test_decode_amd():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.post("/decode", json={
            "platform": "amd",
            "value": "0xBE00000000800400"
        })
    assert response.status_code == 200
    data = response.json()
    assert "error_type" in data
    assert "details" in data

@pytest.mark.asyncio
async def test_decode_intel():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.post("/decode", json={
            "platform": "intel",
            "value": "0xFE00000000800400"
        })
    assert response.status_code == 200
    data = response.json()
    assert "error_type" in data

@pytest.mark.asyncio
async def test_analysis_flow():
    # 1. 建立任務
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        create_res = await ac.post("/analysis/start", json={
            "file_path": "C:\\test\\dump.dmp",
            "platform": "amd"
        })
    assert create_res.status_code == 200
    task_id = create_res.json()["id"]
    
    # 2. 獲取任務狀態
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        get_res = await ac.get(f"/analysis/{task_id}")
    assert get_res.status_code == 200
    assert get_res.json()["id"] == task_id
    
    # 3. 測試 AI 建議 (Mock)
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        ai_res = await ac.post(f"/analysis/ai-suggest?task_id={task_id}")
    assert ai_res.status_code == 200
    assert "suggestion" in ai_res.json()
