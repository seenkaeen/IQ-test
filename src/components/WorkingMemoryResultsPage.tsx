import { Clipboard, RotateCcw, Timer } from "lucide-react";
import { useMemo, useState } from "react";
import type { WorkingMemoryMode, WorkingMemoryResult, WorkingMemoryTrial } from "../types";

const MAX_SPAN = 12;

type WorkingMemoryResultsPageProps = {
  result: WorkingMemoryResult;
  onRetry: () => void;
};

export default function WorkingMemoryResultsPage({ result, onRetry }: WorkingMemoryResultsPageProps) {
  const [copied, setCopied] = useState(false);
  const forward = modeStats(result.trials, "forward");
  const backward = modeStats(result.trials, "backward");
  const interpretation = interpretResult(result);
  const shareText = useMemo(() => buildShareText(result, interpretation.headline), [interpretation.headline, result]);

  async function copyShareText() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="results-page memory-results-page">
      <section className="results-hero">
        <div>
          <p className="eyebrow">Working memory result</p>
          <h1>{interpretation.headline}</h1>
          <p className="hero-lede">{interpretation.summary}</p>
        </div>
        <button className="primary-action" type="button" onClick={onRetry}>
          <RotateCcw size={18} aria-hidden="true" />
          Retry test
        </button>
      </section>

      <section className="result-stats" aria-label="Working memory score summary">
        <div className="stat-block">
          <span>Max forward span</span>
          <strong>{result.maxForwardSpan || "-"}</strong>
        </div>
        <div className="stat-block">
          <span>Max backward span</span>
          <strong>{result.maxBackwardSpan || "-"}</strong>
        </div>
        <div className="stat-block">
          <span>Total accuracy</span>
          <strong>{result.accuracyPercentage}%</strong>
        </div>
        <div className="stat-block">
          <span>Average response</span>
          <strong>{formatMs(result.averageResponseTimeMs)}</strong>
        </div>
      </section>

      <section className="memory-breakdown-grid">
        <article className="memory-breakdown-panel">
          <h2>Forward Recall</h2>
          <progress className="breakdown-track" max={MAX_SPAN} value={result.maxForwardSpan} aria-label={`Forward span ${result.maxForwardSpan}`} />
          <div className="breakdown-meta">
            <span>{forward.correct}/{forward.total} correct</span>
            <span>{forward.accuracy}% accuracy</span>
          </div>
          <p>{forward.interpretation}</p>
        </article>
        <article className="memory-breakdown-panel">
          <h2>Backward Recall</h2>
          <progress className="breakdown-track" max={MAX_SPAN} value={result.maxBackwardSpan} aria-label={`Backward span ${result.maxBackwardSpan}`} />
          <div className="breakdown-meta">
            <span>{backward.correct}/{backward.total} correct</span>
            <span>{backward.accuracy}% accuracy</span>
          </div>
          <p>{backward.interpretation}</p>
        </article>
      </section>

      <section className="decision-feedback-grid">
        <div className="decision-feedback-panel">
          <h2>Strengths</h2>
          <ul>
            {interpretation.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="decision-feedback-panel">
          <h2>Growth Focus</h2>
          <ul>
            {interpretation.weaknesses.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="share-section" aria-labelledby="memory-share-title">
        <div className="review-heading">
          <div>
            <h2 id="memory-share-title">Shareable Summary</h2>
            <p>Copy this short text for a post, message, or personal log.</p>
          </div>
          <button className="secondary-action" type="button" onClick={copyShareText}>
            <Clipboard size={18} aria-hidden="true" />
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <textarea className="share-textarea" readOnly value={shareText} aria-label="Shareable working memory result summary" />
      </section>

      <section className="review-section">
        <div className="review-heading">
          <div>
            <h2>Trial Review</h2>
            <p>Every sequence is random, so replaying gives a fresh challenge.</p>
          </div>
          <div className="completed-date">
            <Timer size={18} aria-hidden="true" />
            <span>{formatDate(result.completedAt)}</span>
          </div>
        </div>
        <div className="review-list">
          {result.trials.map((trial, index) => (
            <article className={`review-item ${trial.correct ? "review-correct" : "review-wrong"}`} key={`${trial.mode}-${index}`}>
              <div className="review-item-top">
                <span>
                  {index + 1}. {trial.mode === "forward" ? "Forward" : "Backward"} span {trial.length}
                </span>
                <strong>{trial.correct ? "Correct" : "Missed"}</strong>
              </div>
              <p>
                Expected: <strong>{trial.expected}</strong>. Your answer: <strong>{trial.response || "blank"}</strong>.
              </p>
              <p className="explanation">Response time: {formatMs(trial.responseTimeMs)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="disclaimer-section compact">
        <h2>Estimate Only</h2>
        <p>
          This digit span task is useful for practice and self-reflection, but it is not a clinical memory assessment.
          Sleep, stress, device keyboard, distraction, and repeated practice can all affect the result.
        </p>
      </section>
    </main>
  );
}

function modeStats(trials: WorkingMemoryTrial[], mode: WorkingMemoryMode) {
  const modeTrials = trials.filter((trial) => trial.mode === mode);
  const correct = modeTrials.filter((trial) => trial.correct).length;
  const maxSpan = modeTrials.filter((trial) => trial.correct).reduce((max, trial) => Math.max(max, trial.length), 0);
  const accuracy = modeTrials.length === 0 ? 0 : Math.round((correct / modeTrials.length) * 100);
  return {
    total: modeTrials.length,
    correct,
    accuracy,
    maxSpan,
    interpretation: spanInterpretation(mode, maxSpan)
  };
}

function interpretResult(result: WorkingMemoryResult) {
  const spanBalance = result.maxForwardSpan - result.maxBackwardSpan;
  const combined = result.maxForwardSpan + result.maxBackwardSpan;
  const headline =
    combined >= 16
      ? "Excellent digit span control"
      : combined >= 13
        ? "Strong working memory signal"
        : combined >= 10
          ? "Solid working memory baseline"
          : "Developing digit span control";

  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (result.maxForwardSpan >= 7) {
    strengths.push("You held longer forward sequences without losing order.");
  } else {
    weaknesses.push("Forward span can improve with chunking and quieter rehearsal.");
  }

  if (result.maxBackwardSpan >= 6) {
    strengths.push("You handled mental reordering well in backward recall.");
  } else {
    weaknesses.push("Backward recall is the main growth area; practice reversing short groups before trying longer spans.");
  }

  if (result.accuracyPercentage >= 70) {
    strengths.push("Your accuracy stayed steady across repeated attempts.");
  } else {
    weaknesses.push("Accuracy dropped under load, so slow down and confirm the full sequence before submitting.");
  }

  if (spanBalance >= 3) {
    weaknesses.push("Forward recall is much stronger than backward recall, suggesting reordering load is the bottleneck.");
  }

  if (strengths.length === 0) {
    strengths.push("You completed both modes, giving a clear baseline to replay against.");
  }

  if (weaknesses.length === 0) {
    weaknesses.push("Your next growth target is pushing one digit beyond today's best span while staying accurate.");
  }

  return {
    headline,
    summary: `${spanInterpretation("forward", result.maxForwardSpan)} ${spanInterpretation("backward", result.maxBackwardSpan)} Total accuracy was ${result.accuracyPercentage}%.`,
    strengths,
    weaknesses: weaknesses.slice(0, 3)
  };
}

function spanInterpretation(mode: WorkingMemoryMode, span: number) {
  const label = mode === "forward" ? "forward" : "backward";
  if (span >= 8 && mode === "forward") {
    return `Your ${label} span is very strong for this browser task.`;
  }
  if (span >= 7 && mode === "backward") {
    return `Your ${label} span shows strong mental control under reversal load.`;
  }
  if (span >= 6) {
    return `Your ${label} span is solid and gives you a good replay target.`;
  }
  if (span >= 4) {
    return `Your ${label} span is a usable baseline, especially if you were on mobile or distracted.`;
  }
  return `Your ${label} span did not stabilize yet; replay when focused for a cleaner estimate.`;
}

function buildShareText(result: WorkingMemoryResult, headline: string) {
  return `Working Memory Test: ${headline}. Forward span ${result.maxForwardSpan}, backward span ${result.maxBackwardSpan}, ${result.accuracyPercentage}% accuracy, avg response ${formatMs(result.averageResponseTimeMs)}.`;
}

function formatMs(value: number) {
  return `${(value / 1000).toFixed(1)}s`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}
