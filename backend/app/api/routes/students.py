from datetime import datetime, timezone
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_current_user, require_role
from app.db.database import students_collection
from app.schemas.student import (
    EquityAnalysisResponse,
    Recommendation,
    StudentCreate,
    StudentResponse,
)
from app.services.equity_service import build_equity_analysis
from app.services.ml_service import generate_recommendation


router = APIRouter(tags=["students"])


def serialize_student(student: dict) -> StudentResponse:
    return StudentResponse(
        id=student["_id"],
        name=student["name"],
        age=student["age"],
        previous_test_scores=student["previous_test_scores"],
        learning_time_per_day=student["learning_time_per_day"],
        interaction_level=student["interaction_level"],
        background_group=student["background_group"],
        average_score=student["average_score"],
        recommendations=Recommendation(**student["recommendations"]),
        created_by=student.get("created_by"),
        created_at=student["created_at"],
    )


@router.post("/add-student", response_model=StudentResponse, status_code=status.HTTP_201_CREATED)
def add_student(
    payload: StudentCreate,
    current_user=Depends(require_role(["student", "admin"])),
):
    recommendation = generate_recommendation(payload.model_dump())
    student = {
        "_id": str(uuid4()),
        "name": payload.name,
        "age": payload.age,
        "previous_test_scores": payload.previous_test_scores,
        "learning_time_per_day": payload.learning_time_per_day,
        "interaction_level": payload.interaction_level,
        "background_group": payload.background_group,
        "average_score": round(
            sum(payload.previous_test_scores) / len(payload.previous_test_scores), 2
        ),
        "recommendations": recommendation,
        "created_by": current_user["_id"],
        "created_at": datetime.now(timezone.utc),
    }
    students_collection.insert_one(student)
    return serialize_student(student)


@router.get("/students", response_model=list[StudentResponse])
def get_students(current_user=Depends(require_role(["admin"]))):
    students = students_collection.find().sort("created_at", -1)
    return [serialize_student(student) for student in students]


@router.get("/recommendations/{student_id}", response_model=Recommendation)
def get_recommendation(student_id: str, current_user=Depends(get_current_user)):
    student = students_collection.find_one({"_id": student_id})
    if not student:
        raise HTTPException(status_code=404, detail="Student not found.")

    is_owner = student.get("created_by") == current_user["_id"]
    if current_user["role"] != "admin" and not is_owner:
        raise HTTPException(status_code=403, detail="Not allowed to view this recommendation.")

    return Recommendation(**student["recommendations"])


@router.get("/equity-analysis", response_model=EquityAnalysisResponse)
def get_equity_analysis(current_user=Depends(require_role(["admin"]))):
    students = list(students_collection.find())
    return build_equity_analysis(students)
