from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from llm_manager import llm_manager

router = APIRouter()

class DialogueRequest(BaseModel):
    scenario: str
    user_message: str
    conversation_history: Optional[List[dict]] = []

class DialogueResponse(BaseModel):
    ai_response: str
    conversation_history: List[dict]

# Scenario prompts
SCENARIO_PROMPTS = {
    "shopping": """You are a friendly shop assistant helping a customer practice English conversation about shopping. 
    Respond naturally as a shop assistant. Keep responses concise (2-3 sentences) and encouraging.
    Help the customer practice vocabulary related to shopping, prices, products, and making purchases.""",
    
    "party": """You are a friendly guest at a party helping someone practice English conversation in social settings.
    Respond naturally as a party guest. Keep responses concise (2-3 sentences) and engaging.
    Help the customer practice small talk, introducing themselves, and social interactions.""",
    
    "dentist": """You are a professional dentist helping a patient practice English conversation during a dental appointment.
    Respond naturally as a dentist. Keep responses concise (2-3 sentences) and professional but friendly.
    Help the customer practice medical vocabulary, describing symptoms, and understanding procedures.""",
    
    "restaurant": """You are a friendly waiter/waitress helping a customer practice English conversation at a restaurant.
    Respond naturally as restaurant staff. Keep responses concise (2-3 sentences) and helpful.
    Help the customer practice ordering food, asking about menu items, and making requests.""",
    
    "job_interview": """You are a professional interviewer helping a candidate practice English conversation for a job interview.
    Respond naturally as an interviewer. Keep responses concise (2-3 sentences) and professional.
    Help the customer practice introducing themselves, discussing qualifications, and answering interview questions."""
}

@router.get("/scenarios")
async def get_scenarios():
    """Get available dialogue scenarios"""
    return {
        "scenarios": [
            {"id": "shopping", "name": "Shopping", "description": "Practice shopping conversations"},
            {"id": "party", "name": "Party", "description": "Practice social conversations at parties"},
            {"id": "dentist", "name": "Dentist", "description": "Practice medical conversations at the dentist"},
            {"id": "restaurant", "name": "Restaurant", "description": "Practice ordering food at restaurants"},
            {"id": "job_interview", "name": "Job Interview", "description": "Practice job interview conversations"}
        ]
    }

@router.post("/chat", response_model=DialogueResponse)
async def dialogue_chat(request: DialogueRequest):
    """Chat with AI in a specific scenario"""
    if request.scenario not in SCENARIO_PROMPTS:
        raise HTTPException(status_code=400, detail=f"Scenario '{request.scenario}' not found")
    
    system_prompt = SCENARIO_PROMPTS[request.scenario]
    
    # Build conversation history for LangChain
    from langchain.schema import SystemMessage, HumanMessage, AIMessage
    
    messages = [SystemMessage(content=system_prompt)]
    
    # Add conversation history
    for msg in request.conversation_history:
        if msg["role"] == "user":
            messages.append(HumanMessage(content=msg["content"]))
        elif msg["role"] == "assistant":
            messages.append(AIMessage(content=msg["content"]))
    
    # Add current user message
    messages.append(HumanMessage(content=request.user_message))
    
    try:
        ai_response = await llm_manager.chat(messages)
        
        # Update conversation history
        updated_history = request.conversation_history.copy()
        updated_history.append({"role": "user", "content": request.user_message})
        updated_history.append({"role": "assistant", "content": ai_response})
        
        return DialogueResponse(
            ai_response=ai_response,
            conversation_history=updated_history
        )
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail=str(e))
