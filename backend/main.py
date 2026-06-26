from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import dialogue, correction
import os

app = FastAPI(title="AI Talk Tutor")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(dialogue.router, prefix="/api/dialogue", tags=["dialogue"])
app.include_router(correction.router, prefix="/api/correction", tags=["correction"])

@app.get("/")
async def root():
    return {"message": "AI Talk Tutor API"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
