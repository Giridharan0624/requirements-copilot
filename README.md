# 🚀 Requirements Copilot

A full-stack generative AI dashboard designed to effortlessly convert raw product ideas and feature requests into fully structured engineering specifications.

---

## 🏗️ Architecture

The project is structured as a Monorepo containing decoupled Backend and Frontend services:

### 🐍 [Backend](./backend) (FastAPI)
*   **Engine**: Asynchronous pipeline running 6 specialized LLM agents via `llama-3.3-70b-versatile` on Groq.
*   **Agents**:
    1.  `Requirements Cleaner` — Sanitizes inputs
    2.  `Feature Extractor` — Groups core functionalities
    3.  `User Story Builder` — Writes behavior setups
    4.  `API Designer` & `DB Modeler` — Maps state boundaries (Parallel workflow)
    5.  `Validator` — Validates assumptions & asks clarifications
*   **Database**: SQLite with `aiosqlite` ORM handling fast history queries.
*   **Security**: JWT-based Authentication guards with Passlib hashing.

### ⚛️ [Frontend](./frontend) (Next.js 16)
*   **UI System**: Glass-morphic dashboard optimized with Tailwind CSS.
*   **Features**:
    *   Auth pipeline (`/login`, `/signup`) with secure Axios token header injection.
    *   Live JSON Tab render view supporting sequential specs read-outs.
    *   Full-page history index.

---

## 🛠️ Setup and Installation

### 1. Prerequisites
*   [Python 3.10+](https://www.python.org/downloads/)
*   [Node.js 18+](https://nodejs.org/)
*   A **Groq API Key** from [Console.groq.com](https://console.groq.com/)

---

### 2. Backend Setup

1.  Navigate into the backend folder:
    ```powershell
    cd backend
    ```
2.  Install dependencies:
    ```powershell
    pip install -r requirements.txt
    ```
3.  Configure your credentials:
    Create a `.env` file inside the `backend/` folder following `.env.example`:
    ```env
    GROQ_API_KEY=your_groq_api_key_here
    LLM_MODEL=llama-3.3-70b-versatile
    ```
4.  Run the server:
    ```powershell
    python main.py
    ```
    *The backend will boot up on `http://localhost:8001`.*

---

### 3. Frontend Setup

1.  Navigate into the frontend folder:
    ```powershell
    cd frontend
    ```
2.  Install dependencies:
    ```powershell
    npm install
    ```
3.  Run the development server:
    ```powershell
    npm run dev
    ```
    *The frontend will boot up on `http://localhost:3000`.*

---

## 📋 usage
1.  Open `http://localhost:3000` and click **Sign Up** to create a test account.
2.  Enter raw feature requirements inside the prompt box on the dashboard (e.g. *"Build a splitwise application with groups and expense settlement calculation"*).
3.  Click **Generate Specs 🚀** and watch your spec populate instantaneously!

Enjoy your new AI Requirements Copilot!
