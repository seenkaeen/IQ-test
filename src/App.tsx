import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import DecisionAssessmentPage from "./components/DecisionAssessmentPage";
import DecisionResultsPage from "./components/DecisionResultsPage";
import ResultsPage from "./components/ResultsPage";
import TestPage from "./components/TestPage";
import TestsPage from "./components/TestsPage";
import { tests } from "./data/tests";
import type { Answers, AssessmentResult, DecisionAnswers, DecisionResult, TestDefinition } from "./types";
import { calculateDecisionResult } from "./utils/decisionScoring";
import { calculateResult } from "./utils/scoring";

const RESULT_STORAGE_KEY = "cognitive-reasoning-results-by-test";
const LEGACY_RESULT_STORAGE_KEY = "cognitive-reasoning-last-result";
const DECISION_RESULT_STORAGE_KEY = "cognitive-reasoning-decision-result";
const THEME_STORAGE_KEY = "cognitive-reasoning-theme";

type AppMode = "tests" | "test" | "results" | "decision" | "decision-results";
type Theme = "light" | "dark";

export default function App() {
  const [mode, setMode] = useState<AppMode>("tests");
  const [selectedTest, setSelectedTest] = useState<TestDefinition>(tests[0]);
  const [resultsByTest, setResultsByTest] = useState<Partial<Record<string, AssessmentResult>>>(() => loadResultsByTest());
  const [decisionResult, setDecisionResult] = useState<DecisionResult | null>(() => loadDecisionResult());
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

  function handleDecisionComplete(answers: DecisionAnswers) {
    const result = calculateDecisionResult(answers, new Date().toISOString());
    setDecisionResult(result);
    localStorage.setItem(DECISION_RESULT_STORAGE_KEY, JSON.stringify(result));
    setMode("decision-results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="site-header">
        <button className="brand-button" type="button" onClick={() => setMode("tests")}>
          <span className="brand-mark">CR</span>
          <span>Cognitive Reasoning Estimate</span>
        </button>
        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
      </header>

      {mode === "tests" && (
        <TestsPage
          tests={tests}
          resultsByTest={resultsByTest}
          decisionResult={decisionResult}
          onStart={startTest}
          onViewResult={viewResult}
          onStartDecision={startDecisionAssessment}
          onViewDecisionResult={viewDecisionResult}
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
          onStart={startTest}
          onViewResult={viewResult}
          onStartDecision={startDecisionAssessment}
          onViewDecisionResult={viewDecisionResult}
        />
      )}
      {mode === "decision" && <DecisionAssessmentPage onComplete={handleDecisionComplete} />}
      {mode === "decision-results" && decisionResult && (
        <DecisionResultsPage result={decisionResult} onRestart={startDecisionAssessment} />
      )}
      {mode === "decision-results" && !decisionResult && (
        <TestsPage
          tests={tests}
          resultsByTest={resultsByTest}
          decisionResult={null}
          onStart={startTest}
          onViewResult={viewResult}
          onStartDecision={startDecisionAssessment}
          onViewDecisionResult={viewDecisionResult}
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
    return JSON.parse(raw) as DecisionResult;
  } catch {
    localStorage.removeItem(DECISION_RESULT_STORAGE_KEY);
    return null;
  }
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
      return JSON.parse(raw) as Partial<Record<string, AssessmentResult>>;
    } catch {
      localStorage.removeItem(RESULT_STORAGE_KEY);
    }
  }

  const legacyRaw = localStorage.getItem(LEGACY_RESULT_STORAGE_KEY);
  if (!legacyRaw) {
    return {};
  }

  try {
    const legacyResult = JSON.parse(legacyRaw) as AssessmentResult;
    const migratedResult: AssessmentResult = {
      ...legacyResult,
      testId: legacyResult.testId ?? "test-1",
      testTitle: legacyResult.testTitle ?? "Test 1: Core Reasoning"
    };
    return {
      [migratedResult.testId]: migratedResult
    };
  } catch {
    localStorage.removeItem(LEGACY_RESULT_STORAGE_KEY);
    return {};
  }
}
