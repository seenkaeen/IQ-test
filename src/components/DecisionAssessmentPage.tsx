import { ArrowLeft, ArrowRight, CheckCircle2, SkipForward } from "lucide-react";
import { useState } from "react";
import { decisionScenarios } from "../data/decisionScenarios";
import type { DecisionAnswers } from "../types";
import ProgressBar from "./ProgressBar";

type DecisionAssessmentPageProps = {
  onComplete: (answers: DecisionAnswers) => void;
};

export default function DecisionAssessmentPage({ onComplete }: DecisionAssessmentPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<DecisionAnswers>({});
  const currentScenario = decisionScenarios[currentIndex];
  const answeredCount = decisionScenarios.filter((scenario) => answers[scenario.id]).length;
  const unansweredCount = decisionScenarios.length - answeredCount;

  function handleSelect(optionId: string) {
    setAnswers((previous) => ({
      ...previous,
      [currentScenario.id]: optionId
    }));

    window.setTimeout(() => {
      setCurrentIndex((index) => Math.min(index + 1, decisionScenarios.length - 1));
    }, 180);
  }

  return (
    <main className="decision-page">
      <section className="decision-shell">
        <div className="active-test-heading">
          <p className="eyebrow">Advanced logical scenarios</p>
          <h1>Decision-Making Profile</h1>
          <p>30 scenario-based questions. This does not estimate IQ; it evaluates how you reason through choices.</p>
        </div>

        <div className="test-topbar">
          <div className="decision-count">
            <strong>{currentIndex + 1}</strong>
            <span>of {decisionScenarios.length}</span>
          </div>
          <ProgressBar answered={answeredCount} total={decisionScenarios.length} />
        </div>

        <div className="test-layout">
          <aside className="question-map" aria-label="Scenario navigation">
            <p className="map-label">Scenarios</p>
            <div className="map-grid">
              {decisionScenarios.map((scenario, index) => {
                const answered = Boolean(answers[scenario.id]);
                const active = index === currentIndex;

                return (
                  <button
                    className={`map-dot ${active ? "map-active" : ""} ${answered ? "map-answered" : ""}`}
                    key={scenario.id}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to scenario ${index + 1}${answered ? ", answered" : ", not answered"}`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="test-main">
            <article className="decision-card">
              <div className="question-kicker">
                <span>
                  Scenario {currentIndex + 1} of {decisionScenarios.length}
                </span>
                <span>{currentScenario.domain}</span>
              </div>

              <div className="decision-title-row">
                <div>
                  <h2>{currentScenario.title}</h2>
                  <p>{currentScenario.scenario}</p>
                </div>
                <div className="difficulty-pill">
                  <span>Mode</span>
                  <strong>Logic</strong>
                </div>
              </div>

              <p className="decision-prompt">{currentScenario.prompt}</p>

              <div className="decision-option-list" role="radiogroup" aria-label="Decision options">
                {currentScenario.options.map((option) => {
                  const selected = answers[currentScenario.id] === option.id;

                  return (
                    <button
                      className={`decision-option ${selected ? "answer-selected" : ""}`}
                      key={option.id}
                      type="button"
                      onClick={() => handleSelect(option.id)}
                      role="radio"
                      aria-checked={selected}
                    >
                      <span className="option-id">{option.id}</span>
                      <span>
                        <strong>{option.label}</strong>
                        <small>{option.detail}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </article>

            <div className="test-controls">
              <button
                className="secondary-action"
                type="button"
                onClick={() => setCurrentIndex((index) => Math.max(index - 1, 0))}
                disabled={currentIndex === 0}
              >
                <ArrowLeft size={18} aria-hidden="true" />
                Back
              </button>
              <button
                className="secondary-action"
                type="button"
                onClick={() => setCurrentIndex((index) => Math.min(index + 1, decisionScenarios.length - 1))}
                disabled={currentIndex === decisionScenarios.length - 1}
              >
                <SkipForward size={18} aria-hidden="true" />
                Skip
              </button>
              <button
                className="secondary-action"
                type="button"
                onClick={() => setCurrentIndex((index) => Math.min(index + 1, decisionScenarios.length - 1))}
                disabled={currentIndex === decisionScenarios.length - 1}
              >
                Next
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <button className="primary-action submit-action" type="button" onClick={() => onComplete(answers)}>
                <CheckCircle2 size={18} aria-hidden="true" />
                Submit{unansweredCount > 0 ? ` (${unansweredCount} open)` : ""}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
