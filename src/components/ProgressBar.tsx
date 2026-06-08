type ProgressBarProps = {
  answered: number;
  total: number;
};

export default function ProgressBar({ answered, total }: ProgressBarProps) {
  const percentage = total === 0 ? 0 : Math.round((answered / total) * 100);

  return (
    <div className="progress-shell" aria-label={`${answered} of ${total} questions answered`}>
      <div className="progress-meta">
        <span>{answered} answered</span>
        <span>{percentage}% complete</span>
      </div>
      <progress className="progress-track" max={100} value={percentage} aria-label={`${percentage}% complete`} />
    </div>
  );
}
