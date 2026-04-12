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

## Prerequisites

Before setting up the project, ensure you have installed:
- **Python 3.10+** - https://www.python.org/
- **Node.js & npm** - https://nodejs.org/ (LTS version recommended)
- **MongoDB Community** - https://www.mongodb.com/try/download/community
- **Git** (optional) - https://git-scm.com/

## Clone or Setup from GitHub

### First Time Setup on a New Laptop

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/personalized-learning-equity-analyzer.git
cd "personalized-learning-equity-analyzer"

# OR if copying folder manually, navigate to the project directory
cd "Personalized learning project"
```

## MongoDB Setup (One-time)

Create the MongoDB data directory:

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Path "C:\data\db" -Force
```

Install MongoDB Community Edition from: https://www.mongodb.com/try/download/community

## Backend Setup

1. Navigate to backend directory and create virtual environment:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
```

2. Install Python dependencies:

```powershell
pip install -r requirements.txt
```

3. Setup environment variables (create `.env` file):

```powershell
copy .env.example .env
```

Contents of `.env`:
```
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=personalized_learning_equity
JWT_SECRET=change-me-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=120
FRONTEND_URL=http://localhost:5173
```

4. Run the FastAPI server:

```powershell
python -m uvicorn app.main:app --reload --port 8000
```

The backend will be available at: **http://localhost:8000**
- API docs: **http://localhost:8000/docs**

## Frontend Setup

1. Navigate to frontend directory:

```powershell
cd frontend
```

2. Install npm dependencies:

```powershell
npm install
```

3. (Optional) Create `.env.local` if needed:

```powershell
copy .env.example .env.local
```

4. Start the development server:

```powershell
npm run dev
```

The frontend will be available at: **http://localhost:5173**

## Running All Services Together

You'll need **3 separate terminal/PowerShell windows**:

### Terminal 1: Start MongoDB
```powershell
& "C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe" --dbpath "C:\data\db"
```

Wait for: `"Waiting for connections"`

### Terminal 2: Start Backend
```powershell
cd backend
.venv\Scripts\activate
python -m uvicorn app.main:app --reload --port 8000
```

Wait for: `"Application startup complete"`

### Terminal 3: Start Frontend
```powershell
cd frontend
npm run dev
```

Wait for: `"Local: http://localhost:5173/"`

Then open your browser to: **http://localhost:5173/**

## Features Overview

### Student Dashboard
- Fill in student learning profiles (name, age, scores, learning time, engagement level)
- Get AI-powered personalized learning recommendations
- View suggested study hours and learning topics

### Admin Dashboard  
- View all registered students
- See equity analysis metrics (Equity Score, performance parity, disparate impact ratio)
- Monitor fairness across different student groups
- View analytics charts

### Authentication
- Register as Student or Admin/Educator
- JWT-based authentication
- Secure password hashing with bcrypt

## Usage Example

1. **Register**: Go to http://localhost:5173/register
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Role: Student (or Admin/Educator)

2. **Login**: Go to http://localhost:5173/login
   - Email: test@example.com
   - Password: password123

3. **For Students**: Add student profiles to get recommendations
   - Click "Student" dashboard
   - Fill in the form with student data
   - View AI recommendations

4. **For Admins**: View equity analytics
   - Click "Admin" dashboard
   - See equity score and student table
   - Monitor fairness metrics

## ML Model

Train the recommendation model manually at any time with:

```bash
cd ml_model
python train_model.py
```

The backend automatically trains the model on first prediction if the artifact is missing.

## Equity Score Logic

```text
Equity Score = 100 - (performance variance * 10)
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **MongoDB not found** | Install from https://www.mongodb.com/try/download/community |
| **Port 8000/5173 already in use** | Kill the process using that port or change port in `.env` and `vite.config.js` |
| **bcrypt error** | Run: `pip install --upgrade bcrypt` |
| **pip install fails** | Update pip: `python -m pip install --upgrade pip` |
| **npm install fails** | Delete `frontend/node_modules` and `frontend/package-lock.json`, then reinstall |
| **Database shows no data in MongoDB Compass** | Database is created on first user registration |
| **"Authentication failed" on login** | Ensure MongoDB is running and you're using correct credentials |
| **Backend returns 422 error** | Check that MongoDB connection is working and `.env` file is correct |
| **CORS errors** | Verify `FRONTEND_URL` in backend `.env` matches your frontend URL |

## Environment Variables Reference

### Backend (`backend/.env`)
```
MONGODB_URI              # MongoDB connection string (default: mongodb://localhost:27017)
DATABASE_NAME           # MongoDB database name (default: personalized_learning_equity)
JWT_SECRET              # Secret key for JWT tokens (change in production!)
JWT_ALGORITHM           # JWT algorithm (default: HS256)
ACCESS_TOKEN_EXPIRE_MINUTES  # Token expiration time (default: 120)
FRONTEND_URL            # Frontend URL for CORS (default: http://localhost:5173)
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/signup` | POST | Register new user |
| `/auth/login` | POST | Login user |
| `/add-student` | POST | Add student profile and get recommendation |
| `/students` | GET | Get all students (admin only) |
| `/recommendations/{student_id}` | GET | Get recommendation for a student |
| `/equity-analysis` | GET | Get equity analysis (admin only) |
| `/health` | GET | Health check |

## Project Structure Details

```
backend/
├── app/
│   ├── main.py                 # FastAPI app initialization
│   ├── api/
│   │   ├── routes/
│   │   │   ├── auth.py        # Auth endpoints (signup/login)
│   │   │   └── students.py    # Student & equity endpoints
│   │   └── deps.py            # Dependencies & auth middleware
│   ├── core/
│   │   ├── config.py          # Settings from .env
│   │   └── security.py        # Password hashing & JWT
│   ├── db/
│   │   └── database.py        # MongoDB connection
│   ├── models/                # (Placeholder for future ORM models)
│   ├── schemas/
│   │   ├── auth.py            # Auth schemas (UserSignup, UserLogin)
│   │   └── student.py         # Student & recommendation schemas
│   └── services/
│       ├── equity_service.py  # Equity analysis calculations
│       └── ml_service.py      # ML recommendation generation
├── requirements.txt           # Python dependencies
└── .env.example              # Environment template

frontend/
├── src/
│   ├── App.jsx               # Main routing component
│   ├── main.jsx              # Entry point
│   ├── api/
│   │   └── client.js         # Axios API client
│   ├── components/
│   │   ├── AuthForm.jsx      # Login/Register form
│   │   ├── EquityScoreCard.jsx
│   │   ├── RecommendationCard.jsx
│   │   ├── StudentForm.jsx   # Add student form
│   │   ├── AnalyticsCharts.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── Shell.jsx         # Layout wrapper
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── StudentDashboardPage.jsx
│   │   ├── AdminDashboardPage.jsx
│   │   └── HomePage.jsx
│   ├── context/
│   │   └── AuthContext.jsx   # Auth state management
│   └── styles/
│       └── main.css          # Global styles
├── vite.config.js
└── package.json

ml_model/
├── train_model.py            # Model training script
├── predictor.py              # ML prediction logic
├── data/
│   └── students_sample.csv   # Sample training data
└── artifacts/                # Saved model files
```

## Contributing

Feel free to open issues or submit pull requests!

## License

This project is open source and available under the MIT License.
