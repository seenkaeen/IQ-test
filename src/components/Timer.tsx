import { Clock } from "lucide-react";

type TimerProps = {
  seconds: number;
};

export default function Timer({ seconds }: TimerProps) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const urgent = seconds <= 300;

  return (
    <div className={`timer ${urgent ? "timer-urgent" : ""}`} aria-live="polite">
      <Clock aria-hidden="true" size={18} />
      <span>
        {String(minutes).padStart(2, "0")}:{String(remainingSeconds).padStart(2, "0")}
      </span>
    </div>
  );
}
