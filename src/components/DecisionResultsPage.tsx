import { CalendarDays, RotateCcw } from "lucide-react";
import { decisionScenarios } from "../data/decisionScenarios";
import type { DecisionResult } from "../types";
import { scenarioDecisionScore } from "../utils/decisionScoring";

type DecisionResultsPageProps = {
  result: DecisionResult;
  onRestart: () => void;
};

export default function DecisionResultsPage({ result, onRestart }: DecisionResultsPageProps) {
  const completedDate = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(result.completedAt));

  return (
    <main className="decision-page">
      <section className="results-hero">
        <div>
          <p className="eyebrow">Decision-making profile</p>
          <h1>{result.bandLabel}</h1>
          <p className="hero-lede">{result.profileSummary}</p>
        </div>
        <button className="primary-action" type="button" onClick={onRestart}>
          <RotateCcw size={18} aria-hidden="true" />
          Restart scenarios
        </button>
      </section>

      <section className="result-stats" aria-label="Decision result summary">
        <div className="stat-block">
          <span>Decision score</span>
          <strong>
            {result.totalScore}/{result.maxScore}
          </strong>
        </div>
        <div className="stat-block">
          <span>Profile strength</span>
          <strong>{result.percentage}%</strong>
        </div>
        <div className="stat-block">
          <span>Strongest skill</span>
          <strong>{result.topSkills[0]}</strong>
        </div>
        <div className="stat-block">
          <span>Growth focus</span>
          <strong>{result.growthSkills[0]}</strong>
        </div>
      </section>

      <section className="decision-feedback-grid">
        <div className="decision-feedback-panel">
          <h2>What You Are Good At</h2>
          <ul>
            {result.strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </div>
        <div className="decision-feedback-panel">
          <h2>How To Improve</h2>
          <ul>
            {result.improvementPlan.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="score-breakdown" aria-labelledby="decision-breakdown-title">
        <div className="review-heading">
          <div>
            <h2 id="decision-breakdown-title">Decision Skill Breakdown</h2>
            <p>This profile measures decision habits, not IQ or clinical ability.</p>
          </div>
          <div className="completed-date">
            <CalendarDays size={18} aria-hidden="true" />
            <span>{completedDate}</span>
          </div>
        </div>

        <div className="breakdown-list">
          {result.skillBreakdown.map((item) => (
            <div className="breakdown-row" key={item.skill}>
              <div className="breakdown-heading">
                <span>{item.skill}</span>
                <strong>
                  {item.score}/{item.maxScore}
                </strong>
              </div>
              <progress className="breakdown-track" max={100} value={item.percentage} aria-label={`${item.skill}: ${item.percentage}%`} />
              <p className="skill-interpretation">{item.interpretation}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="review-section">
        <div className="review-heading">
          <div>
            <h2>Scenario Review</h2>
            <p>Review the reasoning tradeoff behind each selected answer.</p>
          </div>
        </div>

        <div className="review-list">
          {decisionScenarios.map((scenario, index) => {
            const selectedId = result.answers[scenario.id];
            const selectedOption = scenario.options.find((option) => option.id === selectedId);
            const optionScore = scenarioDecisionScore(scenario, selectedId);

            return (
              <article className="review-item decision-review-item" key={scenario.id}>
                <div className="review-item-top">
                  <span>
                    {index + 1}. {scenario.domain}
                  </span>
                  <strong>{selectedOption ? `${optionScore}/24` : "Skipped"}</strong>
                </div>
                <h3>{scenario.title}</h3>
                <p>{scenario.scenario}</p>
                <p>
                  Your choice: <strong>{selectedOption?.label ?? "Skipped"}</strong>
                </p>
                {selectedOption && <p className="explanation">{selectedOption.feedback}</p>}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
