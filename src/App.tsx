import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import DecisionAssessmentPage from "./components/DecisionAssessmentPage";
import DecisionResultsPage from "./components/DecisionResultsPage";
import ResultsPage from "./components/ResultsPage";
import TestPage from "./components/TestPage";
import TestsPage from "./components/TestsPage";
import WorkingMemoryResultsPage from "./components/WorkingMemoryResultsPage";
import WorkingMemoryTestPage from "./components/WorkingMemoryTestPage";
import { tests } from "./data/tests";
import {
  categoryOrder,
  decisionSkillOrder,
  type Answers,
  type AssessmentResult,
  type DecisionAnswers,
  type DecisionResult,
  type TestDefinition,
  type WorkingMemoryMode,
  type WorkingMemoryResult,
  type WorkingMemoryTrial
} from "./types";
import { calculateDecisionResult } from "./utils/decisionScoring";
import { calculateResult } from "./utils/scoring";

const RESULT_STORAGE_KEY = "cognitive-reasoning-results-by-test";
const LEGACY_RESULT_STORAGE_KEY = "cognitive-reasoning-last-result";
const DECISION_RESULT_STORAGE_KEY = "cognitive-reasoning-decision-result";
const WORKING_MEMORY_RESULT_STORAGE_KEY = "cognitive-reasoning-working-memory-result";
const THEME_STORAGE_KEY = "cognitive-reasoning-theme";

type AppMode = "tests" | "test" | "results" | "decision" | "decision-results" | "working-memory" | "working-memory-results";
type Theme = "light" | "dark";

export default function App() {
  const [mode, setMode] = useState<AppMode>("tests");
  const [selectedTest, setSelectedTest] = useState<TestDefinition>(tests[0]);
  const [resultsByTest, setResultsByTest] = useState<Partial<Record<string, AssessmentResult>>>(() => loadResultsByTest());
  const [decisionResult, setDecisionResult] = useState<DecisionResult | null>(() => loadDecisionResult());
  const [workingMemoryResult, setWorkingMemoryResult] = useState<WorkingMemoryResult | null>(() => loadWorkingMemoryResult());
  const [theme, setTheme] = useState<Theme>(() => loadTheme());
  const selectedResult = resultsByTest[selectedTest.id] ?? null;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  function handleComplete(answers: Answers, timeUsedSeconds: number) {
    const result = calculateResult(selectedTest, answers, new Date().toISOString(), timeUsedSeconds);
    const nextResults = {
      ...resultsByTest,
      [selectedTest.id]: result
    };
    setResultsByTest(nextResults);
    localStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(nextResults));
    setMode("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startTest(test: TestDefinition) {
    setSelectedTest(test);
    setMode("test");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function viewResult(test: TestDefinition) {
    setSelectedTest(test);
    setMode("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startDecisionAssessment() {
    setMode("decision");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function viewDecisionResult() {
    setMode("decision-results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startWorkingMemoryTest() {
    setMode("working-memory");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function viewWorkingMemoryResult() {
    setMode("working-memory-results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateHome(sectionId?: string) {
    setMode("tests");
    window.setTimeout(() => {
      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  function handleDecisionComplete(answers: DecisionAnswers) {
    const result = calculateDecisionResult(answers, new Date().toISOString());
    setDecisionResult(result);
    localStorage.setItem(DECISION_RESULT_STORAGE_KEY, JSON.stringify(result));
    setMode("decision-results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleWorkingMemoryComplete(result: WorkingMemoryResult) {
    setWorkingMemoryResult(result);
    localStorage.setItem(WORKING_MEMORY_RESULT_STORAGE_KEY, JSON.stringify(result));
    setMode("working-memory-results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="site-header">
        <button className="brand-button" type="button" onClick={() => navigateHome()}>
          <span className="brand-mark" aria-hidden="true">
            <img src="/icons/logo-mark.svg" alt="" />
          </span>
          <span>Cognitive Reasoning Estimate</span>
        </button>
        <div className="header-actions">
          <nav className="site-nav" aria-label="Primary">
            <a href="#assessments" onClick={(event) => { event.preventDefault(); navigateHome("assessments"); }}>
              Tests
            </a>
            <a href="#faq" onClick={(event) => { event.preventDefault(); navigateHome("faq"); }}>
              FAQ
            </a>
            <a href="#privacy" onClick={(event) => { event.preventDefault(); navigateHome("privacy"); }}>
              Privacy
            </a>
            <a href="#contact" onClick={(event) => { event.preventDefault(); navigateHome("contact"); }}>
              Contact
            </a>
          </nav>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {mode === "tests" && (
        <TestsPage
          tests={tests}
          resultsByTest={resultsByTest}
          decisionResult={decisionResult}
          workingMemoryResult={workingMemoryResult}
          onStart={startTest}
          onViewResult={viewResult}
          onStartDecision={startDecisionAssessment}
          onViewDecisionResult={viewDecisionResult}
          onStartWorkingMemory={startWorkingMemoryTest}
          onViewWorkingMemoryResult={viewWorkingMemoryResult}
        />
      )}
      {mode === "test" && <TestPage test={selectedTest} onComplete={handleComplete} />}
      {mode === "results" && selectedResult && (
        <ResultsPage test={selectedTest} result={selectedResult} onRestart={() => startTest(selectedTest)} />
      )}
      {mode === "results" && !selectedResult && (
        <TestsPage
          tests={tests}
          resultsByTest={resultsByTest}
          decisionResult={decisionResult}
          workingMemoryResult={workingMemoryResult}
          onStart={startTest}
          onViewResult={viewResult}
          onStartDecision={startDecisionAssessment}
          onViewDecisionResult={viewDecisionResult}
          onStartWorkingMemory={startWorkingMemoryTest}
          onViewWorkingMemoryResult={viewWorkingMemoryResult}
        />
      )}
      {mode === "decision" && <DecisionAssessmentPage onComplete={handleDecisionComplete} />}
      {mode === "decision-results" && decisionResult && (
        <DecisionResultsPage result={decisionResult} onRestart={startDecisionAssessment} />
      )}
      {mode === "working-memory" && <WorkingMemoryTestPage onComplete={handleWorkingMemoryComplete} />}
      {mode === "working-memory-results" && workingMemoryResult && (
        <WorkingMemoryResultsPage result={workingMemoryResult} onRetry={startWorkingMemoryTest} />
      )}
      {mode === "working-memory-results" && !workingMemoryResult && (
        <TestsPage
          tests={tests}
          resultsByTest={resultsByTest}
          decisionResult={decisionResult}
          workingMemoryResult={null}
          onStart={startTest}
          onViewResult={viewResult}
          onStartDecision={startDecisionAssessment}
          onViewDecisionResult={viewDecisionResult}
          onStartWorkingMemory={startWorkingMemoryTest}
          onViewWorkingMemoryResult={viewWorkingMemoryResult}
        />
      )}
      {mode === "decision-results" && !decisionResult && (
        <TestsPage
          tests={tests}
          resultsByTest={resultsByTest}
          decisionResult={null}
          workingMemoryResult={workingMemoryResult}
          onStart={startTest}
          onViewResult={viewResult}
          onStartDecision={startDecisionAssessment}
          onViewDecisionResult={viewDecisionResult}
          onStartWorkingMemory={startWorkingMemoryTest}
          onViewWorkingMemoryResult={viewWorkingMemoryResult}
        />
      )}
    </div>
  );
}

function loadDecisionResult(): DecisionResult | null {
  const raw = localStorage.getItem(DECISION_RESULT_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (isDecisionResult(parsed)) {
      return parsed;
    }
  } catch {
  }

  localStorage.removeItem(DECISION_RESULT_STORAGE_KEY);
  return null;
}

function loadWorkingMemoryResult(): WorkingMemoryResult | null {
  const raw = localStorage.getItem(WORKING_MEMORY_RESULT_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (isWorkingMemoryResult(parsed)) {
      return parsed;
    }
  } catch {
  }

  localStorage.removeItem(WORKING_MEMORY_RESULT_STORAGE_KEY);
  return null;
}

function loadTheme(): Theme {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "dark" || saved === "light") {
    return saved;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function loadResultsByTest(): Partial<Record<string, AssessmentResult>> {
  const raw = localStorage.getItem(RESULT_STORAGE_KEY);

  if (raw) {
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (isResultsByTest(parsed)) {
        return parsed;
      }
    } catch {
    }

    localStorage.removeItem(RESULT_STORAGE_KEY);
    return {};
  }

  const legacyRaw = localStorage.getItem(LEGACY_RESULT_STORAGE_KEY);
  if (!legacyRaw) {
    return {};
  }

  try {
    const legacyResult = JSON.parse(legacyRaw) as unknown;
    if (isRecord(legacyResult)) {
      const migratedResult = {
        ...legacyResult,
        testId: isString(legacyResult.testId) ? legacyResult.testId : "test-1",
        testTitle: isString(legacyResult.testTitle) ? legacyResult.testTitle : "Test 1: Core Reasoning"
      };

      if (isAssessmentResult(migratedResult)) {
        return {
          [migratedResult.testId]: migratedResult
        };
      }
    }
  } catch {
  }

  localStorage.removeItem(LEGACY_RESULT_STORAGE_KEY);
  return {};
}

function isResultsByTest(value: unknown): value is Partial<Record<string, AssessmentResult>> {
  if (!isRecord(value)) {
    return false;
  }

  return Object.entries(value).every(([testId, result]) => {
    return isKnownTestId(testId) && isAssessmentResult(result) && result.testId === testId;
  });
}

function isAssessmentResult(value: unknown): value is AssessmentResult {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isKnownTestId(value.testId) &&
    isString(value.testTitle) &&
    isNonNegativeNumber(value.rawScore) &&
    isPositiveNumber(value.maxScore) &&
    isPercentage(value.percentage) &&
    isString(value.estimatedRange) &&
    isString(value.bandLabel) &&
    isString(value.overallPerformance) &&
    isQuestionCategory(value.bestCategory) &&
    isQuestionCategory(value.weakestCategory) &&
    isString(value.reasoningStyle) &&
    isStringArray(value.improvementTips) &&
    isCategoryBreakdownArray(value.categoryBreakdown) &&
    isAnswers(value.answers) &&
    isDateString(value.completedAt) &&
    isNonNegativeNumber(value.timeUsedSeconds)
  );
}

function isDecisionResult(value: unknown): value is DecisionResult {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonNegativeNumber(value.totalScore) &&
    isPositiveNumber(value.maxScore) &&
    isPercentage(value.percentage) &&
    isString(value.bandLabel) &&
    isString(value.profileSummary) &&
    isDecisionSkillArray(value.topSkills, 1) &&
    isDecisionSkillArray(value.growthSkills, 1) &&
    isDecisionSkillBreakdownArray(value.skillBreakdown) &&
    isStringArray(value.strengths) &&
    isStringArray(value.improvementPlan) &&
    isAnswers(value.answers) &&
    isDateString(value.completedAt)
  );
}

function isWorkingMemoryResult(value: unknown): value is WorkingMemoryResult {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isSpanNumber(value.maxForwardSpan) &&
    isSpanNumber(value.maxBackwardSpan) &&
    isNonNegativeInteger(value.totalTrials) &&
    isNonNegativeInteger(value.correctTrials) &&
    value.correctTrials <= value.totalTrials &&
    isPercentage(value.accuracyPercentage) &&
    isNonNegativeNumber(value.averageResponseTimeMs) &&
    isDateString(value.completedAt) &&
    isWorkingMemoryTrialArray(value.trials) &&
    value.trials.length === value.totalTrials
  );
}

function isWorkingMemoryTrialArray(value: unknown): value is WorkingMemoryTrial[] {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      return (
        isRecord(item) &&
        isWorkingMemoryMode(item.mode) &&
        isSpanNumber(item.length) &&
        isDigitString(item.sequence) &&
        item.sequence.length === item.length &&
        isDigitString(item.expected) &&
        item.expected.length === item.length &&
        isDigitString(item.response) &&
        item.response.length <= item.length &&
        typeof item.correct === "boolean" &&
        isNonNegativeNumber(item.responseTimeMs)
      );
    })
  );
}

function isCategoryBreakdownArray(value: unknown) {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      return (
        isRecord(item) &&
        isQuestionCategory(item.category) &&
        isNonNegativeNumber(item.score) &&
        isPositiveNumber(item.maxScore) &&
        isNonNegativeNumber(item.correct) &&
        isNonNegativeNumber(item.attempted) &&
        isPositiveNumber(item.total) &&
        isPercentage(item.percentage)
      );
    })
  );
}

function isDecisionSkillBreakdownArray(value: unknown) {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      return (
        isRecord(item) &&
        isDecisionSkill(item.skill) &&
        isNonNegativeNumber(item.score) &&
        isPositiveNumber(item.maxScore) &&
        isPercentage(item.percentage) &&
        isString(item.interpretation)
      );
    })
  );
}

function isAnswers(value: unknown): value is Answers {
  return isRecord(value) && Object.values(value).every(isString);
}

function isDecisionSkillArray(value: unknown, minimumLength = 0) {
  return Array.isArray(value) && value.length >= minimumLength && value.every(isDecisionSkill);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function isQuestionCategory(value: unknown) {
  return isString(value) && (categoryOrder as readonly string[]).includes(value);
}

function isDecisionSkill(value: unknown) {
  return isString(value) && (decisionSkillOrder as readonly string[]).includes(value);
}

function isWorkingMemoryMode(value: unknown): value is WorkingMemoryMode {
  return value === "forward" || value === "backward";
}

function isKnownTestId(value: unknown) {
  return isString(value) && tests.some((test) => test.id === value);
}

function isDateString(value: unknown) {
  return isString(value) && !Number.isNaN(Date.parse(value));
}

function isPercentage(value: unknown): value is number {
  return isNonNegativeNumber(value) && value <= 100;
}

function isPositiveNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isNonNegativeInteger(value: unknown): value is number {
  return isNonNegativeNumber(value) && Number.isInteger(value);
}

function isSpanNumber(value: unknown): value is number {
  return isNonNegativeInteger(value) && value <= 12;
}

function isDigitString(value: unknown): value is string {
  return isString(value) && /^\d*$/.test(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
