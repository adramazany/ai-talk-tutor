from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    gemini_api_key: str
    model_name: str = "gemini-pro"
    
    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
