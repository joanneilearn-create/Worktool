import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

class AIService:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        self.client = genai.Client(api_key=api_key) if api_key else None
        self.model_name = "gemma-4-31b-it"

    async def get_diagnostic_suggestion(self, windbg_output: str) -> str:
        if not self.client:
            return "錯誤：未設定 GEMINI_API_KEY，無法使用 AI 功能。"

        prompt = f"""
        你是一位資深的 Windows 核心開發工程師與硬體診斷專家。
        請分析下方的 WinDbg !analyze -v 輸出，並提供專業的診斷建議。
        
        輸出內容：
        {windbg_output}
        
        請以繁體中文提供以下資訊：
        1. 故障原因總結
        2. 建議的檢查步驟 (硬體、驅動或韌體)
        3. 針對此類錯誤的預防措施
        """

        try:
            # google-genai SDK uses synchronous calls by default or its own async pattern
            # For the purpose of this implementation, we'll use the basic generate_content
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            return response.text
        except Exception as e:
            return f"AI 分析過程中發生錯誤：{str(e)}"
