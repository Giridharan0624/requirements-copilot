# 🧠 Requirements → User Stories & API Copilot

## ⚙️ Modular + Agent-Based System (Powered by Groq)

---

## 🚀 Overview

This project is a **GenAI-powered Requirements Copilot** that converts raw product requirements into:

* ✅ Features & Modules
* ✅ User Stories
* ✅ API Specifications
* ✅ Database Schema
* ✅ Edge Cases & Constraints
* ✅ User History (Persistent Storage)

The system uses:

* ⚡ **Groq LLM (fast inference)**
* 🧠 **LangChain agent-based pipeline**
* 🧩 **Modular backend architecture**
* 💾 **Persistent history storage**

---

# 🏗️ System Architecture

```text id="6kw2rx"
Next.js (Frontend)
        ↓
FastAPI Backend (API Layer)
        ↓
Service Layer (Business Logic)
        ↓
Agent Orchestrator (LangChain)
        ↓
Groq LLM (LLaMA / Mixtral)
        ↓
Database (Users + History)
```

---

# ⚙️ Tech Stack

## Frontend

* Next.js
* Tailwind CSS
* Axios / Fetch

## Backend

* FastAPI
* JWT Authentication
* LangChain (Agents)

## LLM (Core)

* **Groq API**

  * Models:

    * `llama3-8b`
    * `mixtral-8x7b`

## Database

* SQLite (MVP)
* PostgreSQL (optional)

## Deployment

* Backend → Hugging Face Spaces (mandatory)
* Frontend → Vercel

---

# 🧠 Why Groq?

### ✅ Advantages

* Ultra-fast inference (great UX)
* Free-tier friendly
* Strong instruction following
* Works well with structured prompts

---

### ⚠️ Limitations

* May produce inconsistent JSON
* Occasional hallucination
* Needs validation layer

---

### 🔧 Solution

* Strict prompt formatting
* JSON parsing + retry mechanism
* Validation agent (critical)

---

# 🧩 Modular Backend Architecture

```text id="2g04np"
backend/
│
├── main.py                  # Entry point (FastAPI app)
├── app.py                   # App initialization
│
├── core/                    # Global configs & utilities
│   ├── config.py           # Environment variables
│   ├── security.py         # JWT, password hashing
│   ├── dependencies.py     # Common dependencies
│   ├── constants.py        # Static values
│
├── database/                # DB setup
│   ├── db.py               # DB connection
│   ├── base.py             # Base model
│   ├── models/             # SQLAlchemy models
│   │   ├── user_model.py
│   │   ├── history_model.py
│   │
│   ├── schemas/            # Pydantic schemas
│   │   ├── user_schema.py
│   │   ├── auth_schema.py
│   │   ├── history_schema.py
│   │   ├── generation_schema.py
│
├── modules/                 # Feature-based modules
│
│   ├── auth/               # 🔐 Authentication Module
│   │   ├── routes.py       # /login, /signup
│   │   ├── service.py      # Auth logic
│   │   ├── utils.py        # Token helpers
│   │
│   ├── user/               # 👤 User Module
│   │   ├── service.py      # User operations
│   │
│   ├── generation/         # 🧠 Core AI Module
│   │   ├── routes.py       # /generate-specs
│   │   ├── service.py      # Business logic
│   │   ├── pipeline.py     # Agent orchestration
│   │   ├── formatter.py    # JSON formatting
│   │
│   ├── agents/             # 🤖 AI Agents
│   │   ├── base_agent.py
│   │   ├── cleaner_agent.py
│   │   ├── feature_agent.py
│   │   ├── story_agent.py
│   │   ├── api_agent.py
│   │   ├── db_agent.py
│   │   ├── validator_agent.py
│   │
│   ├── history/            # 📚 History Module
│   │   ├── routes.py       # /history endpoints
│   │   ├── service.py      # DB operations
│   │
│   ├── llm/                # 🧠 LLM Integration Layer
│   │   ├── groq_client.py  # Groq setup
│   │   ├── prompts/        # Prompt templates
│   │   │   ├── cleaner_prompt.txt
│   │   │   ├── feature_prompt.txt
│   │   │   ├── story_prompt.txt
│   │   │   ├── api_prompt.txt
│   │   │   ├── db_prompt.txt
│   │   │   ├── validator_prompt.txt
│
│   ├── utils/              # 🛠 Shared utilities
│   │   ├── json_parser.py  # JSON validation + retry
│   │   ├── logger.py
│   │   ├── helpers.py
│
├── middleware/             # Middleware layer
│   ├── auth_middleware.py  # JWT validation
│   ├── error_handler.py    # Global error handling
│
├── tests/                  # 🧪 Testing
│   ├── test_auth.py
│   ├── test_generation.py
│   ├── test_history.py
│
├── requirements.txt
```

---

# 🧠 Agent-Based Pipeline

Each step uses Groq with specialized prompts:

| Agent           | Role                  |
| --------------- | --------------------- |
| Cleaner Agent   | Normalize input       |
| Feature Agent   | Extract modules       |
| Story Agent     | Generate user stories |
| API Agent       | Generate API specs    |
| DB Agent        | Generate schema       |
| Validator Agent | Validate output       |

---

## 🔄 Pipeline Flow

```text id="o14g2r"
clean → extract → stories → api → db → validate
```

---

## 🧠 Pipeline Implementation

```python id="djqvot"
def run_pipeline(requirement):
    cleaned = cleaner_agent(requirement)
    features = feature_agent(cleaned)
    stories = story_agent(features)
    api = api_agent(stories)
    db = db_agent(stories)
    validated = validator_agent(api, db)

    return {
        "features": features,
        "user_stories": stories,
        "api": api,
        "db_schema": db,
        "validation": validated
    }
```

---

# ⚙️ Groq LLM Integration

```python id="bpbv5m"
from langchain_groq import ChatGroq

llm = ChatGroq(
    model="mixtral-8x7b",
    temperature=0.2
)
```

---

# 🔐 Authentication Module

* Signup
* Login
* JWT token
* Protected routes

---

# 📚 User History Module

## 🎯 Purpose

* Save generated outputs
* Retrieve past requests
* Improve user experience

---

## 🗄️ History Schema

```sql id="v3ux6j"
history (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  requirement TEXT,
  output JSON,
  created_at TIMESTAMP
)
```

---

## 📦 History APIs

```http id="1vvz0y"
GET /history
GET /history/{id}
DELETE /history/{id}
```

---

# 📦 Core API Design

```http id="m0izwy"
POST /signup
POST /login
POST /generate-specs
```

---

## 🔄 Flow

1. User submits requirement
2. Pipeline runs using Groq
3. Output generated
4. Saved to history
5. Response returned

---

# 🎨 Frontend (Next.js)

## Pages

```text id="43pde2"
frontend/
│
├── app/                    # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│
│   ├── login/
│   │   └── page.tsx
│
│   ├── signup/
│   │   └── page.tsx
│
│   ├── dashboard/
│   │   └── page.tsx
│
│   ├── history/
│   │   └── page.tsx
│
├── components/             # Reusable UI
│   ├── InputBox.tsx
│   ├── OutputSection.tsx
│   ├── FeatureList.tsx
│   ├── StoryList.tsx
│   ├── ApiViewer.tsx
│   ├── DbSchemaViewer.tsx
│   ├── HistoryList.tsx
│
├── services/               # API calls
│   ├── api.ts
│   ├── auth.ts
│   ├── generation.ts
│   ├── history.ts
│
├── hooks/                  # Custom hooks
│   ├── useAuth.ts
│   ├── useHistory.ts
│
├── store/                  # State management (optional)
│   ├── authStore.ts
│   ├── appStore.ts
│
├── utils/
│   ├── formatters.ts
│   ├── validators.ts
│
├── styles/
│   ├── globals.css
│
├── public/
│
├── package.json
```

---

## Dashboard UI

```text id="s0ylcd"
[ Input Box ]

[ Generate Button ]

--------------------

[ Features ]
[ User Stories ]
[ API Specs ]
[ DB Schema ]
[ Edge Cases ]
```

---

## History UI

```text id="g5tf7h"
[ Past Requests ]

→ Click to reload result
→ Delete option
→ Timestamp
```

---

# ⚠️ Error Handling

* Invalid input
* LLM failure
* JSON parsing failure
* Auth errors
* DB failures

---

# 🔄 JSON Validation Strategy (IMPORTANT)

### Step 1:

Try parsing output

### Step 2:

If fail → retry with prompt:

```text id="x01l88"
Fix this JSON and return valid format only.
```

---

# 🧪 Testing Strategy

* Unit test agents
* Test pipeline
* Test history CRUD
* Test full flow

---

# 🚀 Deployment

## Backend

* Hugging Face Spaces (FastAPI)

## Frontend

* Vercel

---

# 🧠 Key Design Decisions

* Groq for speed
* Modular backend for scalability
* Agent pipeline for accuracy
* History for real product feel
* Validation layer for reliability

---

# 📊 Expected Outcome

A system that:

✔ Converts requirements → structured specs
✔ Uses Groq-powered AI pipeline
✔ Stores user history
✔ Works end-to-end in production

---

# 🏁 Final Note

This project aligns with the hackathon goal:

> Build a complete, working GenAI product using free tools 

---

## 🔥 Final Insight

This system is not just:

❌ “LLM wrapper”

It is:

✅ **AI-powered Product Engineering Tool**

---
