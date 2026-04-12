import sys
from pathlib import Path


ROOT_DIR = Path(__file__).resolve().parents[3]
ML_DIR = ROOT_DIR / "ml_model"

if str(ML_DIR) not in sys.path:
    sys.path.append(str(ML_DIR))

from predictor import ensure_model_artifacts, predict_recommendation  # noqa: E402


def generate_recommendation(student_payload: dict) -> dict:
    ensure_model_artifacts()
    return predict_recommendation(student_payload)
