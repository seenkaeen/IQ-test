import type { Question } from "../types";
import VisualDisplay, { VisualCellPreview } from "./VisualDisplay";

type QuestionCardProps = {
  question: Question;
  selectedOptionId?: string;
  questionNumber: number;
  totalQuestions: number;
  onSelect: (optionId: string) => void;
};

export default function QuestionCard({
  question,
  selectedOptionId,
  questionNumber,
  totalQuestions,
  onSelect
}: QuestionCardProps) {
  return (
    <article className="question-card">
      <div className="question-kicker">
        <span>
          Question {questionNumber} of {totalQuestions}
        </span>
        <span>{question.category}</span>
      </div>
      <div className="question-title-row">
        <h2>{question.text}</h2>
        <div className="difficulty-pill">
          <span>{question.difficulty}</span>
          <strong>{question.points} pt{question.points > 1 ? "s" : ""}</strong>
        </div>
      </div>

      {question.visual && <VisualDisplay visual={question.visual} />}

      <div className="answer-list" role="radiogroup" aria-label="Answer options">
        {question.options.map((option) => {
          const selected = selectedOptionId === option.id;
          return (
            <button
              className={`answer-option ${selected ? "answer-selected" : ""}`}
              key={option.id}
              onClick={() => onSelect(option.id)}
              type="button"
              role="radio"
              aria-checked={selected}
            >
              <span className="option-id">{option.id}</span>
              {option.visual && <VisualCellPreview cell={option.visual} />}
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
