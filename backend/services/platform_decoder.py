from typing import Dict

class PlatformDecoder:
    @staticmethod
    def decode_amd_mca(status_reg: str) -> Dict:
        """
        Decodes AMD MCA Status Register (simplified example)
        Reference: AMD Architecture Programmer's Manual
        """
        try:
            val = int(status_reg, 16)
        except ValueError:
            return {"error": "Invalid hex value"}

        # Bit 63: VAL (Valid)
        # Bit 62: OVER (Overflow)
        # Bit 61: UC (Uncorrected)
        # Bit 60: EN (Enabled)
        # Bit 59: MISCV (Misc Valid)
        # Bit 58: ADDRV (Addr Valid)
        # Bit 57: PCC (Processor Context Corrupt)
        
        return {
            "valid": bool(val & (1 << 63)),
            "overflow": bool(val & (1 << 62)),
            "uncorrected": bool(val & (1 << 61)),
            "processor_context_corrupt": bool(val & (1 << 57)),
            "error_code": hex(val & 0xFFFF),
            "extended_error_code": hex((val >> 16) & 0x3F)
        }

    @staticmethod
    def decode_intel_mce(mcg_status: str) -> Dict:
        """
        Decodes Intel MCE MCG_STATUS Register
        """
        try:
            val = int(mcg_status, 16)
        except ValueError:
            return {"error": "Invalid hex value"}

        # Bit 0: RIPV (Restart IP Valid)
        # Bit 1: EIPV (Error IP Valid)
        # Bit 2: MCIP (Machine Check In Progress)
        
        return {
            "restart_ip_valid": bool(val & (1 << 0)),
            "error_ip_valid": bool(val & (1 << 1)),
            "machine_check_in_progress": bool(val & (1 << 2))
        }
