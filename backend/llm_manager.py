from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.schema import HumanMessage, SystemMessage
from config import settings
from typing import Optional

class LLMManager:
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(
            model=settings.model_name,
            convert_system_message_to_human=True,
            google_api_key=settings.gemini_api_key,
            temperature=0.7
        )
    
    async def generate_response(self, system_prompt: str, user_message: str) -> str:
        """Generate a response using the LLM"""
        messages = [
            SystemMessage(content=system_prompt),
            HumanMessage(content=user_message)
        ]
        response = await self.llm.ainvoke(messages)
        return response.content
    
    async def chat(self, messages: list) -> str:
        """Chat with the LLM using a conversation history"""
        response = await self.llm.ainvoke(messages)
        return response.content

# Singleton instance
llm_manager = LLMManager()
