# Personalized Learning Equity Analyzer

Personalized Learning Equity Analyzer is a full-stack AI-powered web application that delivers personalized learning recommendations and evaluates fairness across student groups using an Equity Score.

## Tech Stack

- Frontend: React + Vite + Recharts
- Backend: FastAPI + JWT auth + MongoDB
- Machine Learning: scikit-learn Decision Tree
- Database: MongoDB

## Project Structure

```text
frontend/    React client
backend/     FastAPI API, auth, MongoDB integration, equity analytics
ml_model/    Training script, prediction logic, sample dataset, saved model artifacts
```

## Backend Setup

1. Create a virtual environment and install Python dependencies:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

2. Copy the environment file and update values if needed:

```bash
copy .env.example .env
```

3. Start MongoDB locally on the default port, or update `MONGODB_URI` in `.env`.

4. Run the FastAPI server:

```bash
uvicorn app.main:app --reload --port 8000
```

## Frontend Setup

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Copy the environment file:

```bash
copy .env.example .env
```

3. Start the React app:

```bash
npm run dev
```

## ML Model

Train the recommendation model manually at any time with:

```bash
cd ml_model
python train_model.py
```

The backend automatically trains the model on first prediction if the artifact is missing.

## API Endpoints

- `POST /auth/signup`
- `POST /auth/login`
- `POST /add-student`
- `GET /students`
- `GET /recommendations/{id}`
- `GET /equity-analysis`
- `GET /health`

## Equity Score Logic

```text
Equity Score = 100 - (performance variance * 10)
```
