# HCP Pulse AI

HCP Pulse AI is an AI-powered CRM application built for pharmaceutical field representatives to log and manage Healthcare Professional (HCP) interactions.

Instead of filling long forms manually, users can simply describe their meeting in natural language. The AI understands the conversation, extracts important details, fills the interaction form automatically, and helps the user review the information before saving it.

The application follows a Human-in-the-Loop approach, where the AI assists the user, but the final review and confirmation are always done by the user.

---

# Features

- Log HCP interactions using AI conversation
- Auto-fill interaction form from natural language
- Multi-turn conversation for missing information
- Review and edit interaction before saving
- Retrieve previous HCP interactions
- Detect positive signals and objections
- Generate Next Best Action recommendations
- View AI agent execution steps
- Save interactions to PostgreSQL
- REST APIs with Swagger documentation

---

# Tech Stack

## Frontend

- React
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Vite

## Backend

- FastAPI
- Python
- SQLAlchemy

## AI

- LangGraph
- Groq LLM (Llama 3.3 70B Versatile)

## Database

- PostgreSQL

---

# Project Structure

```
HCP-Pulse-AI
│
├── frontend
│   ├── src
│   ├── components
│   ├── pages
│   ├── services
│   ├── features
│   └── types
│
├── backend
│   ├── app
│   │   ├── agents
│   │   ├── api
│   │   ├── models
│   │   ├── schemas
│   │   ├── services
│   │   ├── tools
│   │   └── db
│   └── requirements.txt
│
└── README.md
```

---

# LangGraph Workflow

The LangGraph agent manages the complete AI workflow.

1. Classify user intent
2. Extract interaction details
3. Resolve the HCP
4. Ask for missing information if needed
5. Detect interaction signals
6. Recommend the next best action
7. Log or edit the interaction after user confirmation

---

# LangGraph Tools

The application uses five AI tools.

### Log Interaction

Creates a new interaction after the user reviews and confirms the AI-generated draft.

### Edit Interaction

Updates an existing interaction without changing other fields.

### Retrieve HCP Context

Fetches previous interactions for a selected HCP.

### Detect Interaction Signals

Extracts:

- Positive signals
- Objections
- Requests
- Competitor mentions
- Overall sentiment

### Recommend Next Best Action

Suggests the next action based on previous interactions and detected signals.

---

# Application Flow

```
User

↓

AI Copilot

↓

LangGraph Agent

↓

Interaction Draft

↓

User Review

↓

Review & Save

↓

PostgreSQL
```

---

# Setup

## Clone the repository

```bash
git clone <repository-url>
```

---

## Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate
```

Windows

```bash
venv\Scripts\activate
```

Install packages

```bash
pip install -r requirements.txt
```

Create a `.env` file.

Example:

```env
DATABASE_URL=postgresql://username:password@localhost/hcp_pulse_ai

GROQ_API_KEY=your_groq_api_key
```

Run the backend

```bash
uvicorn app.main:app --reload
```

Swagger

```
http://localhost:8000/docs
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Application

```
http://localhost:5173
```

---

# API Endpoints

## HCP

- Create HCP
- List HCPs
- Get HCP
- Update HCP

## Interaction

- Create Interaction
- Get Interactions
- Update Interaction

## AI

- Test Groq Connection

## Agent

- Process AI Message
- Confirm Interaction

---

# Example

User message

```
Log my meeting with Dr. Emily Carter.

The meeting was held virtually today.

We discussed NeuroPlus efficacy and patient adherence.

I shared the latest clinical study.

The doctor was interested in the results but wanted more pricing information.

We agreed to follow up next Friday.
```

The AI automatically:

- Extracts structured information
- Fills the interaction form
- Detects signals
- Suggests the next best action
- Allows the user to review before saving

---

# Future Improvements

- Create new HCP directly from the AI conversation
- Authentication and user roles
- File upload support
- Dashboard and analytics
- Interaction search and filters
- Conversation history
- Export reports

---

# Author

**Varshita Doddakallannavar**

M.Tech Artificial Intelligence
