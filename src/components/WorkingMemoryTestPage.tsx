import { ArrowLeftRight, CheckCircle2, Keyboard, Play, RotateCcw, XCircle } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { WorkingMemoryMode, WorkingMemoryResult, WorkingMemoryTrial } from "../types";

const START_LENGTH = 4;
const MAX_LENGTH = 12;
const MAX_MISTAKES_PER_MODE = 3;
const DISPLAY_BASE_MS = 900;
const DISPLAY_MS_PER_DIGIT = 520;

type Stage = "ready" | "showing" | "recalling" | "feedback" | "mode-break";

type NextAction =
  | { kind: "trial"; mode: WorkingMemoryMode; length: number }
  | { kind: "mode-break" }
  | { kind: "complete"; trials: WorkingMemoryTrial[] };

type WorkingMemoryTestPageProps = {
  onComplete: (result: WorkingMemoryResult) => void;
};

export default function WorkingMemoryTestPage({ onComplete }: WorkingMemoryTestPageProps) {
  const [mode, setMode] = useState<WorkingMemoryMode>("forward");
  const [stage, setStage] = useState<Stage>("ready");
  const [sequence, setSequence] = useState("");
  const [length, setLength] = useState(START_LENGTH);
  const [response, setResponse] = useState("");
  const [mistakes, setMistakes] = useState<Record<WorkingMemoryMode, number>>({ forward: 0, backward: 0 });
  const [trials, setTrials] = useState<WorkingMemoryTrial[]>([]);
  const [lastTrial, setLastTrial] = useState<WorkingMemoryTrial | null>(null);
  const [nextAction, setNextAction] = useState<NextAction | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recallStartedAt = useRef(0);

  const expectedResponse = useMemo(() => expectedForMode(sequence, mode), [mode, sequence]);
  const remainingMistakes = MAX_MISTAKES_PER_MODE - mistakes[mode];
  const modeLabel = mode === "forward" ? "Forward recall" : "Backward recall";

  useEffect(() => {
    if (stage !== "showing" || !sequence) {
      return undefined;
    }

    const duration = Math.min(7600, DISPLAY_BASE_MS + sequence.length * DISPLAY_MS_PER_DIGIT);
    const timeoutId = window.setTimeout(() => {
      recallStartedAt.current = performance.now();
      setStage("recalling");
    }, duration);

    return () => window.clearTimeout(timeoutId);
  }, [sequence, stage]);

  useEffect(() => {
    if (stage === "recalling") {
      inputRef.current?.focus();
    }
  }, [stage]);

  function startTrial(nextMode = mode, nextLength = length) {
    setMode(nextMode);
    setLength(nextLength);
    setSequence(generateDigitSequence(nextLength));
    setResponse("");
    setLastTrial(null);
    setNextAction(null);
    setStage("showing");
  }

  function startOver() {
    setMode("forward");
    setStage("ready");
    setSequence("");
    setLength(START_LENGTH);
    setResponse("");
    setMistakes({ forward: 0, backward: 0 });
    setTrials([]);
    setLastTrial(null);
    setNextAction(null);
  }

  function startBackwardRound() {
    setMode("backward");
    setLength(START_LENGTH);
    startTrial("backward", START_LENGTH);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (stage !== "recalling" || response.length !== sequence.length) {
      return;
    }

    const correct = response === expectedResponse;
    const responseTimeMs = Math.max(0, Math.round(performance.now() - recallStartedAt.current));
    const trial: WorkingMemoryTrial = {
      mode,
      length,
      sequence,
      expected: expectedResponse,
      response,
      correct,
      responseTimeMs
    };
    const nextTrials = [...trials, trial];
    const nextMistakes = {
      ...mistakes,
      [mode]: correct ? mistakes[mode] : mistakes[mode] + 1
    };
    const shouldEndMode = correct ? length >= MAX_LENGTH : nextMistakes[mode] >= MAX_MISTAKES_PER_MODE;
    const nextLength = correct ? Math.min(length + 1, MAX_LENGTH) : length;

    setTrials(nextTrials);
    setMistakes(nextMistakes);
    setLastTrial(trial);
    setStage("feedback");

    if (shouldEndMode && mode === "forward") {
      setNextAction({ kind: "mode-break" });
    } else if (shouldEndMode) {
      setNextAction({ kind: "complete", trials: nextTrials });
    } else {
      setNextAction({ kind: "trial", mode, length: nextLength });
    }
  }

  function advance() {
    if (!nextAction) {
      return;
    }

    if (nextAction.kind === "mode-break") {
      setStage("mode-break");
      return;
    }

    if (nextAction.kind === "complete") {
      onComplete(buildWorkingMemoryResult(nextAction.trials));
      return;
    }

    startTrial(nextAction.mode, nextAction.length);
  }

  function handleResponseChange(value: string) {
    setResponse(value.replace(/\D/g, "").slice(0, sequence.length));
  }

  const forwardStats = modeStats(trials, "forward");

  return (
    <main className="memory-page">
      <section className="memory-shell">
        <div className="active-test-heading">
          <p className="eyebrow">Working Memory Test</p>
          <h1>Digit Span Recall</h1>
          <p>
            Watch the digits, hold them in mind, then type them back. The test runs forward recall first and backward
            recall second.
          </p>
        </div>

        <div className="memory-status-grid" aria-label="Working memory test status">
          <div className="stat-block">
            <span>Mode</span>
            <strong>{modeLabel}</strong>
          </div>
          <div className="stat-block">
            <span>Current span</span>
            <strong>{length} digits</strong>
          </div>
          <div className="stat-block">
            <span>Mistakes left</span>
            <strong>{Math.max(0, remainingMistakes)}</strong>
          </div>
          <div className="stat-block">
            <span>Max level</span>
            <strong>{MAX_LENGTH}</strong>
          </div>
        </div>

        {stage === "ready" && (
          <>
            <section className="memory-card memory-intro-card">
              <div>
                <p className="eyebrow">Two modes</p>
                <h2>Start with 4 digits. Earn longer spans by getting them right.</h2>
                <p>
                  Forward recall asks you to repeat the sequence exactly. Backward recall asks you to reverse it. There
                  are no traps, no disappearing controls, and no penalty for typing slowly beyond the response time that
                  is shown in your results.
                </p>
              </div>
              <div className="memory-mode-preview" aria-label="Test modes">
                <span>
                  <Keyboard size={18} aria-hidden="true" />
                  Forward: 4 8 1 6
                </span>
                <span>
                  <ArrowLeftRight size={18} aria-hidden="true" />
                  Backward: 6 1 8 4
                </span>
              </div>
              <button className="primary-action" type="button" onClick={() => startTrial("forward", START_LENGTH)}>
                <Play size={18} aria-hidden="true" />
                Start working memory test
              </button>
            </section>

            <section className="memory-seo-section" aria-labelledby="working-memory-info-title">
              <div>
                <h2 id="working-memory-info-title">What working memory is</h2>
                <p>
                  Working memory is the short-term mental workspace you use to hold information while doing something
                  with it. It helps with mental math, reading comprehension, following directions, reasoning under time
                  pressure, and switching between steps in a problem.
                </p>
              </div>
              <div>
                <h2>How this digit span test works</h2>
                <p>
                  Each round shows a random digit sequence for a brief, readable interval. After it disappears, you type
                  the digits from memory. Correct answers increase the span by one digit; mistakes repeat the same span
                  until that mode ends.
                </p>
              </div>
              <div>
                <h2>Why results are estimates</h2>
                <p>
                  A browser digit span is a useful practice signal, not a clinical measurement. Fatigue, distractions,
                  device keyboard, practice effects, and strategy can all affect your score.
                </p>
              </div>
            </section>
          </>
        )}

        {stage === "showing" && (
          <section className="memory-card memory-stage-card" aria-live="polite">
            <p className="eyebrow">Memorize</p>
            <h2>{modeLabel}</h2>
            <div className="digit-sequence" aria-label={`Digit sequence with ${sequence.length} digits`}>
              {sequence.split("").map((digit, index) => (
                <span key={`${digit}-${index}`}>{digit}</span>
              ))}
            </div>
            <p className="memory-helper">The digits will hide automatically. Keep your eyes on the sequence.</p>
          </section>
        )}

        {stage === "recalling" && (
          <section className="memory-card memory-stage-card">
            <p className="eyebrow">Recall</p>
            <h2>{mode === "forward" ? "Type the digits in the same order." : "Type the digits in reverse order."}</h2>
            <form className="memory-recall-form" onSubmit={handleSubmit}>
              <label htmlFor="memory-response">
                Enter {sequence.length} digits
                <input
                  autoComplete="off"
                  className="memory-input"
                  id="memory-response"
                  inputMode="numeric"
                  maxLength={sequence.length}
                  onChange={(event) => handleResponseChange(event.target.value)}
                  pattern="[0-9]*"
                  ref={inputRef}
                  type="text"
                  value={response}
                />
              </label>
              <div className="memory-input-meta">
                <span>
                  {response.length}/{sequence.length} digits entered
                </span>
                <span>Press Enter to submit</span>
              </div>
              <button className="primary-action" disabled={response.length !== sequence.length} type="submit">
                <CheckCircle2 size={18} aria-hidden="true" />
                Submit answer
              </button>
            </form>
          </section>
        )}

        {stage === "feedback" && lastTrial && (
          <section className={`memory-card memory-feedback-card ${lastTrial.correct ? "memory-correct" : "memory-wrong"}`}>
            <div className="memory-feedback-heading">
              {lastTrial.correct ? <CheckCircle2 size={24} aria-hidden="true" /> : <XCircle size={24} aria-hidden="true" />}
              <div>
                <p className="eyebrow">{lastTrial.correct ? "Correct" : "Needs another try"}</p>
                <h2>{lastTrial.length}-digit {lastTrial.mode} recall</h2>
              </div>
            </div>
            <div className="memory-answer-grid">
              <div>
                <span>Expected</span>
                <strong>{lastTrial.expected}</strong>
              </div>
              <div>
                <span>Your answer</span>
                <strong>{lastTrial.response}</strong>
              </div>
              <div>
                <span>Response time</span>
                <strong>{formatMs(lastTrial.responseTimeMs)}</strong>
              </div>
            </div>
            <button className="primary-action" type="button" onClick={advance}>
              {nextAction?.kind === "complete" ? "See results" : nextAction?.kind === "mode-break" ? "Continue" : "Next sequence"}
            </button>
          </section>
        )}

        {stage === "mode-break" && (
          <section className="memory-card memory-intro-card">
            <div>
              <p className="eyebrow">Forward round complete</p>
              <h2>Your max forward span is {forwardStats.maxSpan || "not set yet"}.</h2>
              <p>
                Backward recall is harder because you have to hold the digits and mentally reorder them. It starts again
                at {START_LENGTH} digits.
              </p>
            </div>
            <div className="memory-answer-grid">
              <div>
                <span>Forward correct</span>
                <strong>{forwardStats.correct}/{forwardStats.total}</strong>
              </div>
              <div>
                <span>Forward mistakes</span>
                <strong>{forwardStats.mistakes}</strong>
              </div>
            </div>
            <button className="primary-action" type="button" onClick={startBackwardRound}>
              <Play size={18} aria-hidden="true" />
              Start backward recall
            </button>
          </section>
        )}

        {stage !== "ready" && (
          <button className="secondary-action memory-reset-action" type="button" onClick={startOver}>
            <RotateCcw size={18} aria-hidden="true" />
            Restart memory test
          </button>
        )}
      </section>
    </main>
  );
}

function generateDigitSequence(length: number) {
  let sequence = "";
  while (sequence.length < length) {
    const digit = String(Math.floor(Math.random() * 10));
    const lastTwo = sequence.slice(-2);
    if (lastTwo.length === 2 && lastTwo[0] === digit && lastTwo[1] === digit) {
      continue;
    }
    sequence += digit;
  }
  return sequence;
}

function expectedForMode(sequence: string, mode: WorkingMemoryMode) {
  return mode === "forward" ? sequence : sequence.split("").reverse().join("");
}

function buildWorkingMemoryResult(trials: WorkingMemoryTrial[]): WorkingMemoryResult {
  const correctTrials = trials.filter((trial) => trial.correct);
  const totalResponseTime = trials.reduce((total, trial) => total + trial.responseTimeMs, 0);

  return {
    maxForwardSpan: maxCorrectSpan(trials, "forward"),
    maxBackwardSpan: maxCorrectSpan(trials, "backward"),
    totalTrials: trials.length,
    correctTrials: correctTrials.length,
    accuracyPercentage: trials.length === 0 ? 0 : Math.round((correctTrials.length / trials.length) * 100),
    averageResponseTimeMs: trials.length === 0 ? 0 : Math.round(totalResponseTime / trials.length),
    completedAt: new Date().toISOString(),
    trials
  };
}

function maxCorrectSpan(trials: WorkingMemoryTrial[], mode: WorkingMemoryMode) {
  const spans = trials.filter((trial) => trial.mode === mode && trial.correct).map((trial) => trial.length);
  return spans.length > 0 ? Math.max(...spans) : 0;
}

function modeStats(trials: WorkingMemoryTrial[], mode: WorkingMemoryMode) {
  const modeTrials = trials.filter((trial) => trial.mode === mode);
  const correct = modeTrials.filter((trial) => trial.correct).length;
  return {
    correct,
    total: modeTrials.length,
    mistakes: modeTrials.length - correct,
    maxSpan: maxCorrectSpan(trials, mode)
  };
}

function formatMs(value: number) {
  return `${(value / 1000).toFixed(1)}s`;
}
