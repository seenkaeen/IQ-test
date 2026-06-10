import {
  AlertTriangle,
  ArrowLeftRight,
  BarChart3,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  GitBranch,
  Keyboard,
  Layers,
  Mail,
  Play,
  ShieldCheck,
  Target
} from "lucide-react";
import { decisionScenarios } from "../data/decisionScenarios";
import type { AssessmentResult, DecisionResult, TestDefinition, WorkingMemoryResult } from "../types";
import { maxDecisionScore } from "../utils/decisionScoring";
import { maxScoreForQuestions } from "../utils/scoring";

type TestsPageProps = {
  tests: TestDefinition[];
  resultsByTest: Partial<Record<string, AssessmentResult>>;
  decisionResult: DecisionResult | null;
  workingMemoryResult: WorkingMemoryResult | null;
  onStart: (test: TestDefinition) => void;
  onViewResult: (test: TestDefinition) => void;
  onStartDecision: () => void;
  onViewDecisionResult: () => void;
  onStartWorkingMemory: () => void;
  onViewWorkingMemoryResult: () => void;
};

export default function TestsPage({
  tests,
  resultsByTest,
  decisionResult,
  workingMemoryResult,
  onStart,
  onViewResult,
  onStartDecision,
  onViewDecisionResult,
  onStartWorkingMemory,
  onViewWorkingMemoryResult
}: TestsPageProps) {
  return (
    <main className="tests-page">
      <section className="tests-hero">
        <div className="hero-copy">
          <p className="eyebrow">Cognitive reasoning test library</p>
          <h1>Timed IQ-style practice tests for sharper reasoning</h1>
          <p className="hero-lede">
            Practice pattern recognition, matrix reasoning, number sequences, verbal analogies, logical deduction,
            spatial thinking, working memory, and decision judgment. Results are broad educational estimates for
            self-reflection, not clinical IQ diagnoses.
          </p>
          <div className="hero-actions" aria-label="Assessment shortcuts">
            {tests.map((test) => (
              <a className="secondary-action" href={`#${test.id}`} key={test.id}>
                Test {test.number}
              </a>
            ))}
            <a className="secondary-action" href="#decision-assessment">
              Decision profile
            </a>
            <a className="secondary-action" href="#working-memory-test">
              Working memory
            </a>
          </div>
        </div>
        <div className="hero-panel" aria-label="Assessment library summary">
          <div className="metric">
            <strong>{tests.length + 2}</strong>
            <span>available assessments</span>
          </div>
          <div className="metric">
            <strong>40</strong>
            <span>IQ-style questions per test</span>
          </div>
          <div className="metric">
            <strong>2</strong>
            <span>digit span modes</span>
          </div>
          <div className="metric">
            <strong>30</strong>
            <span>decision scenarios</span>
          </div>
        </div>
      </section>

      <section className="seo-overview" aria-labelledby="overview-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What this measures</p>
            <h2 id="overview-title">A practical snapshot of reasoning habits</h2>
          </div>
          <p>
            These assessments sample multiple reasoning formats so you can notice strengths, weak spots, and pacing
            patterns across different kinds of cognitive work.
          </p>
        </div>
        <div className="info-band">
          <div className="info-item">
            <Brain size={22} aria-hidden="true" />
            <div>
              <h3>Reasoning Skills</h3>
              <p>Visual patterns, matrix rules, analogies, logic, spatial rotation, digit span memory, and timed problem solving.</p>
            </div>
          </div>
          <div className="info-item">
            <ClipboardCheck size={22} aria-hidden="true" />
            <div>
              <h3>Score Estimation</h3>
              <p>Correct answers, item difficulty, categories, and time combine into conservative score ranges.</p>
            </div>
          </div>
          <div className="info-item">
            <ShieldCheck size={22} aria-hidden="true" />
            <div>
              <h3>Local Results</h3>
              <p>Completed results are stored in your browser only. This static app has no account system or backend.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="test-library" id="assessments" aria-labelledby="test-library-title">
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
              <article className="test-card" id={test.id} key={test.id}>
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

      <section className="test-library" aria-labelledby="memory-library-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Replayable challenge</p>
            <h2 id="memory-library-title">Working Memory Test</h2>
          </div>
          <p>
            A fast digit span test that measures how many numbers you can hold and manipulate in immediate memory.
          </p>
        </div>

        <article className="test-card memory-library-card" id="working-memory-test">
          <div className="test-card-top">
            <div className="test-number memory-number">
              <span>Mode</span>
              <strong>WM</strong>
            </div>
            {workingMemoryResult && (
              <div className="completion-badge">
                <CheckCircle2 size={16} aria-hidden="true" />
                Completed
              </div>
            )}
          </div>

          <h3>Working Memory Test</h3>
          <p className="test-subtitle">Forward and backward digit span recall</p>
          <p>
            Memorize a short digit sequence, type it back, then climb to longer spans. Forward recall checks clean
            storage; backward recall adds mental reordering. Each replay generates fresh sequences.
          </p>

          <div className="test-stats">
            <span>
              <Keyboard size={16} aria-hidden="true" />
              Starts at 4 digits
            </span>
            <span>
              <ArrowLeftRight size={16} aria-hidden="true" />
              2 recall modes
            </span>
            <span>
              <Target size={16} aria-hidden="true" />
              Max 12 digits
            </span>
          </div>

          <div className="emphasis-list" aria-label="Working memory test emphasis">
            <span>Replayable</span>
            <span>Mobile friendly</span>
            <span>No account</span>
          </div>

          {workingMemoryResult && (
            <div className="last-result-strip">
              <span>Last spans</span>
              <strong>
                F{workingMemoryResult.maxForwardSpan} / B{workingMemoryResult.maxBackwardSpan}
              </strong>
              <small>{workingMemoryResult.accuracyPercentage}% accuracy</small>
            </div>
          )}

          <div className="test-card-actions">
            <button className="primary-action" type="button" onClick={onStartWorkingMemory}>
              <Play size={18} aria-hidden="true" />
              {workingMemoryResult ? "Retake" : "Start"}
            </button>
            {workingMemoryResult && (
              <button className="secondary-action" type="button" onClick={onViewWorkingMemoryResult}>
                <BarChart3 size={18} aria-hidden="true" />
                Review
              </button>
            )}
          </div>
        </article>
      </section>

      <section className="test-library" aria-labelledby="decision-library-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Advanced logic</p>
            <h2 id="decision-library-title">Decision-Making Assessment</h2>
          </div>
          <p>This page does not estimate IQ. It focuses on how well you reason through realistic choices and tradeoffs.</p>
        </div>

        <article className="test-card decision-library-card" id="decision-assessment">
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

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Questions before you start</p>
            <h2 id="faq-title">Cognitive Test FAQ</h2>
          </div>
          <p>Clear expectations matter more than a dramatic score. Use the result as a prompt for practice and reflection.</p>
        </div>
        <div className="faq-grid">
          <article>
            <h3>Is this a real IQ test?</h3>
            <p>
              No. It is an educational self-assessment for practice, entertainment, and self-reflection. It is not a
              standardized clinical IQ test and cannot diagnose intelligence, learning needs, or mental health conditions.
            </p>
          </article>
          <article>
            <h3>What does the test measure?</h3>
            <p>
              It samples visual patterns, matrix rules, number sequences, verbal analogies, logical deduction, spatial
              reasoning, working memory, timed problem solving, digit span recall, and practical decision judgment.
            </p>
          </article>
          <article>
            <h3>How are scores estimated?</h3>
            <p>
              Answers are scored by correctness and item difficulty, then summarized by category and mapped to broad,
              conservative ranges. The ranges are useful for reflection, not formal classification.
            </p>
          </article>
        </div>
      </section>

      <section className="legal-section" id="privacy" aria-labelledby="privacy-title">
        <div className="legal-heading">
          <ShieldCheck size={22} aria-hidden="true" />
          <div>
            <p className="eyebrow">Privacy Policy</p>
            <h2 id="privacy-title">What data this static app handles</h2>
          </div>
        </div>
        <p>
          The app runs in your browser and does not require an account. Your answers, theme choice, and completed results
          are saved locally in your browser storage so you can review them later. The app does not intentionally collect,
          sell, or share personal information.
        </p>
        <p>
          Your hosting provider may process standard access logs such as IP address, user agent, referrer, request path,
          and timestamp. Replace this placeholder policy with your final legal text if your host, analytics, ads, forms,
          or third-party tools change how data is processed.
        </p>
      </section>

      <section className="legal-section" id="terms" aria-labelledby="terms-title">
        <div className="legal-heading">
          <FileText size={22} aria-hidden="true" />
          <div>
            <p className="eyebrow">Terms of Use</p>
            <h2 id="terms-title">Use this assessment responsibly</h2>
          </div>
        </div>
        <p>
          This site is provided for educational, entertainment, and self-reflection purposes. Results are estimates based
          on the questions in this app and are not promises of ability, academic outcome, employment suitability, or
          psychological status.
        </p>
        <p>
          Do not use results to make medical, educational placement, hiring, legal, or other high-stakes decisions. The
          app is provided as-is, and you are responsible for how you interpret and use the feedback.
        </p>
      </section>

      <section className="legal-section" id="contact" aria-labelledby="contact-title">
        <div className="legal-heading">
          <Mail size={22} aria-hidden="true" />
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Reach the site owner</h2>
          </div>
        </div>
        <p>
          For launch, replace these placeholder addresses with monitored inboxes on your real domain. General contact:
          <a href="mailto:hello@YOUR-DOMAIN.com"> hello@YOUR-DOMAIN.com</a>. Security reports:
          <a href="mailto:security@YOUR-DOMAIN.com"> security@YOUR-DOMAIN.com</a>.
        </p>
      </section>

      <section className="disclaimer-section" id="disclaimer" aria-labelledby="disclaimer-title">
        <div className="legal-heading">
          <AlertTriangle size={22} aria-hidden="true" />
          <div>
            <p className="eyebrow">Disclaimer</p>
            <h2 id="disclaimer-title">Not a clinical IQ diagnosis</h2>
          </div>
        </div>
        <p>
          Cognitive Reasoning Estimate is an educational, entertainment, and self-reflection tool. It is not a
          professionally standardized IQ test, clinical assessment, medical service, psychological diagnosis, or substitute
          for evaluation by a qualified professional.
        </p>
      </section>

      <footer className="site-footer">
        <a href="#assessments">Assessments</a>
        <a href="#privacy">Privacy</a>
        <a href="#terms">Terms</a>
        <a href="#contact">Contact</a>
        <a href="#disclaimer">Disclaimer</a>
        <span>Replace YOUR-DOMAIN.com before launch.</span>
      </footer>
    </main>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}
