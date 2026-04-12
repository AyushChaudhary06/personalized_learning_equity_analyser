from collections import Counter, defaultdict
from statistics import variance

from app.schemas.student import (
    EquityAnalysisResponse,
    GroupPerformance,
    RecommendationDistribution,
)


def build_equity_analysis(students: list[dict]) -> EquityAnalysisResponse:
    if not students:
        return EquityAnalysisResponse(
            equity_score=100.0,
            performance_parity=0.0,
            disparate_impact_ratio=1.0,
            performance_variance=0.0,
            group_performance=[],
            recommendation_distribution=[],
        )

    grouped_scores: dict[str, list[float]] = defaultdict(list)
    grouped_recommendations: dict[str, list[str]] = defaultdict(list)

    for student in students:
        group = student["background_group"]
        grouped_scores[group].append(student["average_score"])
        grouped_recommendations[group].append(student["recommendations"]["content_level"])

    group_performance = [
        GroupPerformance(
            group=group,
            average_performance=round(sum(scores) / len(scores), 2),
            student_count=len(scores),
        )
        for group, scores in grouped_scores.items()
    ]
    group_performance.sort(key=lambda item: item.group)

    averages = [item.average_performance for item in group_performance]
    performance_variance = round(variance(averages), 4) if len(averages) > 1 else 0.0
    performance_parity = round(max(averages) - min(averages), 2) if averages else 0.0

    recommendation_distribution = []
    favorable_rates = []
    for group, recs in grouped_recommendations.items():
        counts = Counter(recs)
        favorable = counts.get("Medium", 0) + counts.get("Hard", 0)
        favorable_rate = favorable / len(recs) if recs else 0.0
        favorable_rates.append(favorable_rate)
        recommendation_distribution.append(
            RecommendationDistribution(
                group=group,
                easy=counts.get("Easy", 0),
                medium=counts.get("Medium", 0),
                hard=counts.get("Hard", 0),
                favorable_rate=round(favorable_rate, 2),
            )
        )

    recommendation_distribution.sort(key=lambda item: item.group)
    disparate_impact_ratio = (
        round(min(favorable_rates) / max(favorable_rates), 2)
        if favorable_rates and max(favorable_rates) > 0
        else 1.0
    )

    equity_score = max(0.0, round(100 - (performance_variance * 10), 2))

    return EquityAnalysisResponse(
        equity_score=equity_score,
        performance_parity=performance_parity,
        disparate_impact_ratio=disparate_impact_ratio,
        performance_variance=performance_variance,
        group_performance=group_performance,
        recommendation_distribution=recommendation_distribution,
    )
