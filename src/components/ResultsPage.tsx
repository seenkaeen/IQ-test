import { CalendarDays, RotateCcw } from "lucide-react";
import type { AssessmentResult, TestDefinition } from "../types";
import ScoreBreakdown from "./ScoreBreakdown";

type ResultsPageProps = {
  test: TestDefinition;
  result: AssessmentResult;
  onRestart: () => void;
};

export default function ResultsPage({ test, result, onRestart }: ResultsPageProps) {
  const completedDate = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(result.completedAt));
  const minutesUsed = Math.floor(result.timeUsedSeconds / 60);
  const secondsUsed = result.timeUsedSeconds % 60;

  return (
    <main className="results-page">
      <section className="results-hero">
        <div>
          <p className="eyebrow">Educational estimate - Test {test.number}</p>
          <h1>Estimated range: {result.estimatedRange}</h1>
          <p className="hero-lede">{result.overallPerformance}</p>
        </div>
        <button className="primary-action" type="button" onClick={onRestart}>
          <RotateCcw size={18} aria-hidden="true" />
          Restart test
        </button>
      </section>

      <section className="result-stats" aria-label="Result summary">
        <div className="stat-block">
          <span>Raw score</span>
          <strong>
            {result.rawScore}/{result.maxScore}
          </strong>
        </div>
        <div className="stat-block">
          <span>Percentage</span>
          <strong>{result.percentage}%</strong>
        </div>
        <div className="stat-block">
          <span>Performance band</span>
          <strong>{result.bandLabel}</strong>
        </div>
        <div className="stat-block">
          <span>Time used</span>
          <strong>
            {minutesUsed}:{String(secondsUsed).padStart(2, "0")}
          </strong>
        </div>
      </section>

      <section className="interpretation">
        <div>
          <h2>Reasoning Profile</h2>
          <p>{result.reasoningStyle}</p>
        </div>
        <div>
          <h2>Strengths and Weaknesses</h2>
          <p>
            Best category: <strong>{result.bestCategory}</strong>. Weakest category:{" "}
            <strong>{result.weakestCategory}</strong>.
          </p>
        </div>
      </section>

      <ScoreBreakdown breakdown={result.categoryBreakdown} />

      <section className="improvement-section">
        <h2>How To Improve</h2>
        <ul>
          {result.improvementTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="review-section">
        <div className="review-heading">
          <div>
            <h2>Answer Review</h2>
            <p>Explanations are shown after submission only.</p>
          </div>
          <div className="completed-date">
            <CalendarDays size={18} aria-hidden="true" />
            <span>{completedDate}</span>
          </div>
        </div>

        <div className="review-list">
          {test.questions.map((question, index) => {
            const selectedId = result.answers[question.id];
            const selectedOption = question.options.find((option) => option.id === selectedId);
            const correctOption = question.options.find((option) => option.id === question.correctOptionId);
            const correct = selectedId === question.correctOptionId;

            return (
              <article className={`review-item ${correct ? "review-correct" : "review-wrong"}`} key={question.id}>
                <div className="review-item-top">
                  <span>
                    {index + 1}. {question.category}
                  </span>
                  <strong>{correct ? "Correct" : selectedId ? "Needs review" : "Skipped"}</strong>
                </div>
                <h3>{question.text}</h3>
                <p>
                  Your answer: <strong>{selectedOption?.label ?? "Skipped"}</strong>
                </p>
                <p>
                  Correct answer: <strong>{correctOption?.label}</strong>
                </p>
                <p className="explanation">{question.explanation}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="disclaimer-section compact">
        <h2>Reminder</h2>
        <p>
          This test is for educational and self-assessment purposes only. It is not a professionally standardized IQ test
          and cannot replace an official assessment by a qualified psychologist.
        </p>
      </section>
    </main>
  );
}
