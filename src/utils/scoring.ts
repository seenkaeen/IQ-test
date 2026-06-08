import { categoryOrder, type Answers, type AssessmentResult, type CategoryBreakdown, type QuestionCategory } from "../types";
import type { Question, TestDefinition } from "../types";

export function calculateResult(
  test: TestDefinition,
  answers: Answers,
  completedAt: string,
  timeUsedSeconds: number
): AssessmentResult {
  const maxScore = maxScoreForQuestions(test.questions);
  const rawScore = test.questions.reduce((total, question) => {
    return total + (answers[question.id] === question.correctOptionId ? question.points : 0);
  }, 0);
  const percentage = Math.round((rawScore / maxScore) * 100);
  const range = estimateRange(percentage);
  const categoryBreakdown = buildCategoryBreakdown(test.questions, answers);
  const bestCategory = pickCategory(categoryBreakdown, "best");
  const weakestCategory = pickCategory(categoryBreakdown, "weakest");

  return {
    testId: test.id,
    testTitle: test.title,
    rawScore,
    maxScore,
    percentage,
    estimatedRange: range.estimatedRange,
    bandLabel: range.bandLabel,
    overallPerformance: range.overallPerformance,
    bestCategory,
    weakestCategory,
    reasoningStyle: describeReasoningStyle(bestCategory, weakestCategory),
    improvementTips: [
      "Practice multi-step logic puzzles and explain each inference out loud.",
      "Read dense essays or technical passages, then summarize the argument structure.",
      "Use short daily mental-math drills for sequences, ratios, and estimation.",
      "Train spatial rotation with tangrams, cube nets, and pattern matrices.",
      "Protect sleep, focus, and pacing before timed reasoning tasks."
    ],
    categoryBreakdown,
    answers,
    completedAt,
    timeUsedSeconds
  };
}

function estimateRange(percentage: number) {
  if (percentage < 35) {
    return {
      estimatedRange: "Below 100",
      bandLabel: "Below this test's target range",
      overallPerformance:
        "This result is below the range this assessment is tuned to distinguish. It may reflect pacing, unfamiliarity with the format, or gaps in the sampled reasoning skills."
    };
  }

  if (percentage < 45) {
    return {
      estimatedRange: "100-106",
      bandLabel: "Average to average-good reasoning performance",
      overallPerformance:
        "Your performance is similar to what might be expected from someone around the average to average-good reasoning range on this style of task."
    };
  }

  if (percentage < 55) {
    return {
      estimatedRange: "106-112",
      bandLabel: "Solid reasoning performance",
      overallPerformance:
        "Your performance suggests solid reasoning skill, especially if you worked steadily under the time limit."
    };
  }

  if (percentage < 65) {
    return {
      estimatedRange: "112-118",
      bandLabel: "Good above-average reasoning performance",
      overallPerformance:
        "Your performance is consistent with above-average reasoning on this educational self-assessment."
    };
  }

  if (percentage < 73) {
    return {
      estimatedRange: "118-122",
      bandLabel: "Strong reasoning performance",
      overallPerformance:
        "Your score falls in the lower part of the strong range this test is designed to examine."
    };
  }

  if (percentage < 82) {
    return {
      estimatedRange: "122-126",
      bandLabel: "Very strong reasoning performance",
      overallPerformance:
        "Your result suggests very strong performance across several reasoning formats, with room for distinction on the hardest items."
    };
  }

  if (percentage < 92) {
    return {
      estimatedRange: "126-130",
      bandLabel: "Excellent reasoning performance",
      overallPerformance:
        "Your performance is similar to what might be expected from someone near the top of this assessment's intended range."
    };
  }

  return {
    estimatedRange: "130+",
    bandLabel: "Near-perfect performance on this test",
    overallPerformance:
      "This near-perfect result is above the main range this assessment is tuned for. Treat it as a strong educational indicator, not a clinical score."
  };
}

function buildCategoryBreakdown(questions: Question[], answers: Answers): CategoryBreakdown[] {
  return categoryOrder.map((category) => {
    const categoryQuestions = questions.filter((question) => question.category === category);
    const maxScore = categoryQuestions.reduce((total, question) => total + question.points, 0);
    const score = categoryQuestions.reduce((total, question) => {
      return total + (answers[question.id] === question.correctOptionId ? question.points : 0);
    }, 0);
    const correct = categoryQuestions.filter((question) => answers[question.id] === question.correctOptionId).length;
    const attempted = categoryQuestions.filter((question) => answers[question.id]).length;

    return {
      category,
      score,
      maxScore,
      correct,
      attempted,
      total: categoryQuestions.length,
      percentage: Math.round((score / maxScore) * 100)
    };
  });
}

function pickCategory(breakdown: CategoryBreakdown[], mode: "best" | "weakest"): QuestionCategory {
  const sorted = [...breakdown].sort((a, b) => {
    const direction = mode === "best" ? b.percentage - a.percentage : a.percentage - b.percentage;
    return direction || (mode === "best" ? b.score - a.score : a.score - b.score);
  });
  return sorted[0].category;
}

function describeReasoningStyle(best: QuestionCategory, weakest: QuestionCategory) {
  const bestDescriptions: Record<QuestionCategory, string> = {
    "Pattern recognition": "You were strongest at detecting visual or symbolic regularities.",
    "Matrix reasoning": "You were strongest at integrating multiple visual rules at once.",
    "Number sequences": "You were strongest at quantitative pattern finding.",
    "Verbal analogies": "You were strongest at abstract verbal relationships.",
    "Logical deduction": "You were strongest at rule-based inference.",
    "Spatial reasoning": "You were strongest at mental transformation and spatial relationships.",
    "Working memory": "You were strongest at holding and reorganizing short information.",
    "Timed problem solving": "You were strongest at fast applied reasoning under pressure."
  };

  return `${bestDescriptions[best]} Your lowest area was ${weakest.toLowerCase()}, so targeted practice there may raise your overall consistency.`;
}

export function maxScoreForQuestions(questions: Question[]) {
  return questions.reduce((total, question) => total + question.points, 0);
}
