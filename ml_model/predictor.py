import pickle

import pandas as pd

from train_model import ARTIFACT_PATH, FEATURE_COLUMNS, train_and_save_model


TOPIC_MAP = {
    "Easy": ["Core concepts", "Guided practice", "Short quizzes"],
    "Medium": ["Application exercises", "Mixed revision", "Peer discussion"],
    "Hard": ["Advanced problem solving", "Project-based tasks", "Timed mock tests"],
}


def ensure_model_artifacts():
    if not ARTIFACT_PATH.exists():
        train_and_save_model()


def _load_model():
    ensure_model_artifacts()
    with ARTIFACT_PATH.open("rb") as artifact_file:
        return pickle.load(artifact_file)


def predict_recommendation(student_payload: dict) -> dict:
    model = _load_model()
    average_score = round(
        sum(student_payload["previous_test_scores"]) / len(student_payload["previous_test_scores"]),
        2,
    )
    input_frame = pd.DataFrame(
        [
            {
                "age": student_payload["age"],
                "average_score": average_score,
                "learning_time_per_day": student_payload["learning_time_per_day"],
                "interaction_level": student_payload["interaction_level"],
                "background_group": student_payload["background_group"],
            }
        ],
        columns=FEATURE_COLUMNS,
    )

    predicted_level = model.predict(input_frame)[0]
    probability = float(max(model.predict_proba(input_frame)[0]))
    suggested_study_hours = _suggest_study_hours(predicted_level, average_score)
    rationale = _build_rationale(
        predicted_level,
        average_score,
        student_payload["interaction_level"],
        student_payload["background_group"],
    )

    return {
        "content_level": predicted_level,
        "suggested_study_hours": suggested_study_hours,
        "topics": TOPIC_MAP[predicted_level],
        "confidence": round(probability, 2),
        "rationale": rationale,
    }


def _suggest_study_hours(level: str, average_score: float) -> float:
    baseline = {"Easy": 1.5, "Medium": 2.5, "Hard": 3.5}[level]
    if average_score < 60:
        baseline += 0.5
    if average_score > 85:
        baseline -= 0.5
    return round(max(1.0, baseline), 1)


def _build_rationale(level: str, average_score: float, interaction_level: str, group: str) -> str:
    return (
        f"The model selected a {level.lower()} pathway based on an average score of {average_score}, "
        f"{interaction_level.lower()} interaction, and the {group.lower()} background group."
    )
