# AI Talk Tutor

An English language learning application that helps you practice conversation through simulated dialogues using AI.

## Features

- **Dialogue Simulation**: Practice English conversations in various real-world scenarios (shopping, party, dentist, restaurant, job interview)
- **AI-Powered Corrections**: Get real-time feedback and corrections to improve your English
- **Multiple Scenarios**: Choose from different conversation contexts to practice specific vocabulary and situations
- **Conversation History**: Track your conversation progress and review corrections

## Tech Stack

### Backend
- Python with FastAPI
- LangChain for AI integration
- Google Gemini API
- Pydantic for data validation

### Frontend
- React with Vite
- TailwindCSS for styling
- Lucide React for icons
- Axios for API calls

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- Google Gemini API key

## Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (optional but recommended):
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# On Windows
venv\Scripts\activate
# On Unix/MacOS
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

6. Edit the `.env` file and add your Gemini API key:
```
GEMINI_API_KEY=your_actual_api_key_here
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Start the Backend

In the backend directory:
```bash
cd backend
python main.py
```

The backend will start on `http://localhost:8000`

### Start the Frontend

In the frontend directory (in a new terminal):
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000`

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Select a conversation scenario (e.g., Shopping, Party, Dentist)
3. Start typing your messages in the chat interface
4. The AI will respond as the conversation partner
5. Click "Correct" on any of your messages to get AI-powered feedback and improvements
6. Use the "Reset" button to start a new conversation

## Extending to Other AI Engines

The application uses LangChain, making it easy to switch to other AI providers. To add a new AI engine:

1. Update `backend/llm_manager.py` to support the new provider
2. Modify the `LLMManager` class to use the appropriate LangChain integration
3. Update the configuration in `backend/config.py` if needed

Example for OpenAI:
```python
from langchain_openai import ChatOpenAI

self.llm = ChatOpenAI(
    model="gpt-4",
    openai_api_key=settings.openai_api_key,
    temperature=0.7
)
```

## API Endpoints

### Dialogue Endpoints

- `GET /api/dialogue/scenarios` - Get available conversation scenarios
- `POST /api/dialogue/chat` - Send a message in a dialogue scenario

### Correction Endpoints

- `POST /api/correction/correct` - Correct and improve user's English dialogue

## Project Structure

```
ai-talk-tutor/
├── backend/
│   ├── main.py              # FastAPI application entry point
│   ├── config.py            # Configuration management
│   ├── llm_manager.py       # AI/LLM integration via LangChain
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # Environment variables template
│   └── routes/
│       ├── __init__.py
│       ├── dialogue.py      # Dialogue simulation endpoints
│       └── correction.py    # Dialogue correction endpoints
└── frontend/
    ├── src/
    │   ├── api/             # API client functions
    │   ├── components/      # React components
    │   ├── App.jsx          # Main application component
    │   ├── main.jsx         # React entry point
    │   └── index.css        # Global styles
    ├── package.json         # Node dependencies
    ├── vite.config.js       # Vite configuration
    └── tailwind.config.js   # TailwindCSS configuration
```

## License

MIT
