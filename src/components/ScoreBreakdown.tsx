import type { CategoryBreakdown } from "../types";

type ScoreBreakdownProps = {
  breakdown: CategoryBreakdown[];
};

export default function ScoreBreakdown({ breakdown }: ScoreBreakdownProps) {
  return (
    <section className="score-breakdown" aria-labelledby="breakdown-title">
      <h2 id="breakdown-title">Category Breakdown</h2>
      <div className="breakdown-list">
        {breakdown.map((item) => (
          <div className="breakdown-row" key={item.category}>
            <div className="breakdown-heading">
              <span>{item.category}</span>
              <strong>
                {item.score}/{item.maxScore}
              </strong>
            </div>
            <progress className="breakdown-track" max={100} value={item.percentage} aria-label={`${item.category}: ${item.percentage}%`} />
            <div className="breakdown-meta">
              <span>{item.correct} correct</span>
              <span>{item.attempted}/{item.total} attempted</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
