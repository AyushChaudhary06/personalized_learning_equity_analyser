from pathlib import Path
import pickle

import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder
from sklearn.tree import DecisionTreeClassifier


ROOT = Path(__file__).resolve().parent
DATASET_PATH = ROOT / "data" / "students_sample.csv"
ARTIFACT_PATH = ROOT / "artifacts" / "recommendation_model.pkl"

FEATURE_COLUMNS = [
    "age",
    "average_score",
    "learning_time_per_day",
    "interaction_level",
    "background_group",
]


def train_and_save_model():
    dataset = pd.read_csv(DATASET_PATH)
    dataset["average_score"] = dataset[["score_1", "score_2", "score_3"]].mean(axis=1)

    x = dataset[FEATURE_COLUMNS]
    y = dataset["recommended_level"]

    preprocessor = ColumnTransformer(
        transformers=[
            (
                "categorical",
                OneHotEncoder(handle_unknown="ignore"),
                ["interaction_level", "background_group"],
            )
        ],
        remainder="passthrough",
    )

    model = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            ("classifier", DecisionTreeClassifier(max_depth=4, random_state=42)),
        ]
    )
    model.fit(x, y)

    ARTIFACT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with ARTIFACT_PATH.open("wb") as artifact_file:
        pickle.dump(model, artifact_file)

    return ARTIFACT_PATH


if __name__ == "__main__":
    path = train_and_save_model()
    print(f"Saved model to {path}")
