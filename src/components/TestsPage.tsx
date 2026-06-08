import { BarChart3, Brain, CheckCircle2, Clock, GitBranch, Layers, Play, Target } from "lucide-react";
import { decisionScenarios } from "../data/decisionScenarios";
import type { AssessmentResult, DecisionResult, TestDefinition } from "../types";
import { maxDecisionScore } from "../utils/decisionScoring";
import { maxScoreForQuestions } from "../utils/scoring";

type TestsPageProps = {
  tests: TestDefinition[];
  resultsByTest: Partial<Record<string, AssessmentResult>>;
  decisionResult: DecisionResult | null;
  onStart: (test: TestDefinition) => void;
  onViewResult: (test: TestDefinition) => void;
  onStartDecision: () => void;
  onViewDecisionResult: () => void;
};

export default function TestsPage({
  tests,
  resultsByTest,
  decisionResult,
  onStart,
  onViewResult,
  onStartDecision,
  onViewDecisionResult
}: TestsPageProps) {
  return (
    <main className="tests-page">
      <section className="tests-hero">
        <div className="hero-copy">
          <p className="eyebrow">Cognitive reasoning test library</p>
          <h1>Choose an assessment</h1>
          <p className="hero-lede">
            Each test is a 40-question, 35-minute educational reasoning estimate. Results are reported as conservative
            ranges, never as a clinical or official IQ score.
          </p>
        </div>
        <div className="hero-panel" aria-label="Assessment library summary">
          <div className="metric">
            <strong>{tests.length + 1}</strong>
            <span>available assessments</span>
          </div>
          <div className="metric">
            <strong>40</strong>
            <span>IQ-style questions per test</span>
          </div>
          <div className="metric">
            <strong>30</strong>
            <span>decision scenarios</span>
          </div>
        </div>
      </section>

      <section className="test-library" aria-labelledby="test-library-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">All tests</p>
            <h2 id="test-library-title">Reasoning Assessments</h2>
          </div>
          <p>Take Test 1 first, use Test 2 as a fresh parallel form, then try the decision scenarios for practical judgment feedback.</p>
        </div>

        <div className="test-card-grid">
          {tests.map((test) => {
            const result = resultsByTest[test.id];
            const maxScore = maxScoreForQuestions(test.questions);
            const minutes = Math.round(test.durationSeconds / 60);

            return (
              <article className="test-card" key={test.id}>
                <div className="test-card-top">
                  <div className="test-number">
                    <span>Test</span>
                    <strong>{test.number}</strong>
                  </div>
                  {result && (
                    <div className="completion-badge">
                      <CheckCircle2 size={16} aria-hidden="true" />
                      Completed
                    </div>
                  )}
                </div>

                <h3>{test.title}</h3>
                <p className="test-subtitle">{test.subtitle}</p>
                <p>{test.description}</p>

                <div className="test-stats">
                  <span>
                    <Clock size={16} aria-hidden="true" />
                    {minutes} min
                  </span>
                  <span>
                    <Layers size={16} aria-hidden="true" />
                    {test.questions.length} items
                  </span>
                  <span>
                    <Brain size={16} aria-hidden="true" />
                    {maxScore} pts
                  </span>
                </div>

                <div className="emphasis-list" aria-label={`${test.title} emphasis`}>
                  {test.emphasis.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                {result && (
                  <div className="last-result-strip">
                    <span>Last estimate</span>
                    <strong>{result.estimatedRange}</strong>
                    <small>{formatDate(result.completedAt)}</small>
                  </div>
                )}

                <div className="test-card-actions">
                  <button className="primary-action" type="button" onClick={() => onStart(test)}>
                    <Play size={18} aria-hidden="true" />
                    {result ? "Retake" : "Start"}
                  </button>
                  {result && (
                    <button className="secondary-action" type="button" onClick={() => onViewResult(test)}>
                      <BarChart3 size={18} aria-hidden="true" />
                      Review
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="test-library" aria-labelledby="decision-library-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Advanced logic</p>
            <h2 id="decision-library-title">Decision-Making Assessment</h2>
          </div>
          <p>This page does not estimate IQ. It focuses on how well you reason through realistic choices and tradeoffs.</p>
        </div>

        <article className="test-card decision-library-card">
          <div className="test-card-top">
            <div className="test-number decision-number">
              <span>Mode</span>
              <strong>DM</strong>
            </div>
            {decisionResult && (
              <div className="completion-badge">
                <CheckCircle2 size={16} aria-hidden="true" />
                Completed
              </div>
            )}
          </div>

          <h3>Advanced Logical Decision Scenarios</h3>
          <p className="test-subtitle">30 scenario-based judgment questions</p>
          <p>
            Work through realistic situations involving evidence, risk, ethics, prioritization, adaptability, and long-term
            consequences. The final page gives a detailed profile of what you are good at and what to improve.
          </p>

          <div className="test-stats">
            <span>
              <GitBranch size={16} aria-hidden="true" />
              {decisionScenarios.length} scenarios
            </span>
            <span>
              <Target size={16} aria-hidden="true" />
              6 decision skills
            </span>
            <span>
              <Brain size={16} aria-hidden="true" />
              {maxDecisionScore()} pts
            </span>
          </div>

          <div className="emphasis-list" aria-label="Decision assessment emphasis">
            <span>Advanced logic</span>
            <span>Practical judgment</span>
            <span>No IQ estimate</span>
          </div>

          {decisionResult && (
            <div className="last-result-strip">
              <span>Last profile</span>
              <strong>{decisionResult.bandLabel}</strong>
              <small>{formatDate(decisionResult.completedAt)}</small>
            </div>
          )}

          <div className="test-card-actions">
            <button className="primary-action" type="button" onClick={onStartDecision}>
              <Play size={18} aria-hidden="true" />
              {decisionResult ? "Retake" : "Start"}
            </button>
            {decisionResult && (
              <button className="secondary-action" type="button" onClick={onViewDecisionResult}>
                <BarChart3 size={18} aria-hidden="true" />
                Review
              </button>
            )}
          </div>
        </article>
      </section>

      <section className="disclaimer-section">
        <h2>Important Accuracy Note</h2>
        <p>
          This test is for educational and self-assessment purposes only. It is not a professionally standardized IQ test
          and cannot replace an official assessment by a qualified psychologist.
        </p>
      </section>
    </main>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}
