import subprocess
import re
import os
from typing import Dict, List, Optional

class WinDbgService:
    def __init__(self, kd_path: str = "kd.exe", symbol_path: str = "srv*c:\\symbols*https://msdl.microsoft.com/download/symbols"):
        self.kd_path = kd_path
        self.symbol_path = symbol_path

    async def analyze_dump(self, dump_path: str) -> Dict:
        if not os.path.exists(dump_path):
            return {"error": f"Dump file not found: {dump_path}"}

        # Command: kd.exe -z <path> -c "!analyze -v; q"
        # We also need to set the symbol path
        cmd = [
            self.kd_path,
            "-z", dump_path,
            "-y", self.symbol_path,
            "-c", "!analyze -v; q"
        ]

        try:
            # Using run instead of Popen for simplicity in this version
            # In a real async environment, we might use asyncio.create_subprocess_exec
            process = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
            output = process.stdout
            
            return self._parse_output(output)
        except subprocess.TimeoutExpired:
            return {"error": "WinDbg analysis timed out"}
        except Exception as e:
            return {"error": str(e)}

    def _parse_output(self, output: str) -> Dict:
        result = {
            "bugcheck_code": "",
            "stack_trace": [],
            "registers": {},
            "possible_cause": "",
            "raw_output": output # Keep for debugging
        }

        # Simple Regex parsing
        bugcheck_match = re.search(r"BugCheck ([0-9A-Fa-f]+)", output)
        if bugcheck_match:
            result["bugcheck_code"] = bugcheck_match.group(1)

        # Extract possible cause
        cause_match = re.search(r"PROCESS_NAME:\s+(.+)", output)
        if cause_match:
            result["possible_cause"] = cause_match.group(1)

        # Extract stack trace (simplistic)
        stack_start = output.find("STACK_TEXT:")
        if stack_start != -1:
            stack_lines = output[stack_start:].split("\n")[1:10] # Get first 9 lines
            result["stack_trace"] = [line.strip() for line in stack_lines if line.strip()]

        return result
