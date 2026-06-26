from typing import Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from llm_manager import llm_manager

router = APIRouter()

class CorrectionRequest(BaseModel):
    user_message: str
    context: Optional[str] = "general conversation"

class CorrectionResponse(BaseModel):
    original: str
    corrected: str
    explanation: str
    improvements: list

@router.post("/correct", response_model=CorrectionResponse)
async def correct_dialogue(request: CorrectionRequest):
    """Correct and improve user's English dialogue"""
    
    system_prompt = """You are an English language tutor. Your task is to:
1. Correct any grammatical errors in the user's message
2. Improve the naturalness and fluency of the expression
3. Provide a brief explanation of the corrections
4. List specific improvements made

Respond in the following JSON format:
{
    "corrected": "the corrected version",
    "explanation": "brief explanation of corrections",
    "improvements": ["list of specific improvements"]
}"""
    
    user_prompt = f"""Context: {request.context}
User's message: {request.user_message}

Please correct and improve this message."""
    
    try:
        response = await llm_manager.generate_response(system_prompt, user_prompt)
        
        # Parse the JSON response
        import json
        try:
            correction_data = json.loads(response)
        except json.JSONDecodeError:
            # Fallback if LLM doesn't return valid JSON
            correction_data = {
                "corrected": request.user_message,
                "explanation": "Could not parse correction. Please try again.",
                "improvements": []
            }
        
        return CorrectionResponse(
            original=request.user_message,
            corrected=correction_data.get("corrected", request.user_message),
            explanation=correction_data.get("explanation", ""),
            improvements=correction_data.get("improvements", [])
        )
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail=str(e))
