from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, field_validator


InteractionLevel = Literal["Low", "Medium", "High"]
BackgroundGroup = Literal["Beginner", "Intermediate", "Advanced"]
RecommendationLevel = Literal["Easy", "Medium", "Hard"]


class StudentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    age: int = Field(ge=8, le=100)
    previous_test_scores: list[float] = Field(min_length=1)
    learning_time_per_day: float = Field(gt=0, le=24)
    interaction_level: InteractionLevel
    background_group: BackgroundGroup

    @field_validator("previous_test_scores")
    @classmethod
    def validate_scores(cls, value: list[float]) -> list[float]:
        if any(score < 0 or score > 100 for score in value):
            raise ValueError("Scores must be between 0 and 100.")
        return value


class Recommendation(BaseModel):
    content_level: RecommendationLevel
    suggested_study_hours: float
    topics: list[str]
    confidence: float
    rationale: str


class StudentResponse(BaseModel):
    id: str
    name: str
    age: int
    previous_test_scores: list[float]
    learning_time_per_day: float
    interaction_level: InteractionLevel
    background_group: BackgroundGroup
    average_score: float
    recommendations: Recommendation
    created_by: str | None = None
    created_at: datetime


class GroupPerformance(BaseModel):
    group: str
    average_performance: float
    student_count: int


class RecommendationDistribution(BaseModel):
    group: str
    easy: int
    medium: int
    hard: int
    favorable_rate: float


class EquityAnalysisResponse(BaseModel):
    equity_score: float
    performance_parity: float
    disparate_impact_ratio: float
    performance_variance: float
    group_performance: list[GroupPerformance]
    recommendation_distribution: list[RecommendationDistribution]
