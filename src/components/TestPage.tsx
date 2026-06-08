import { ArrowLeft, ArrowRight, CheckCircle2, SkipForward } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Answers, TestDefinition } from "../types";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";
import Timer from "./Timer";

type TestPageProps = {
  test: TestDefinition;
  onComplete: (answers: Answers, timeUsedSeconds: number) => void;
};

export default function TestPage({ test, onComplete }: TestPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [timeLeft, setTimeLeft] = useState(test.durationSeconds);
  const answersRef = useRef<Answers>({});
  const timeLeftRef = useRef(test.durationSeconds);
  const finishedRef = useRef(false);

  const answeredCount = test.questions.filter((question) => answers[question.id]).length;
  const currentQuestion = test.questions[currentIndex];
  const unansweredCount = test.questions.length - answeredCount;

  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeft(test.durationSeconds);
    answersRef.current = {};
    timeLeftRef.current = test.durationSeconds;
    finishedRef.current = false;
  }, [test]);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  const finishTest = useCallback(() => {
    if (finishedRef.current) {
      return;
    }
    finishedRef.current = true;
    onComplete(answersRef.current, test.durationSeconds - timeLeftRef.current);
  }, [onComplete, test.durationSeconds]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft((seconds) => {
        if (seconds <= 1) {
          window.clearInterval(intervalId);
          return 0;
        }
        return seconds - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (timeLeft === 0) {
      finishTest();
    }
  }, [finishTest, timeLeft]);

  function handleSelect(optionId: string) {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: optionId
    }));

    window.setTimeout(() => {
      setCurrentIndex((index) => Math.min(index + 1, test.questions.length - 1));
    }, 180);
  }

  function handleSkip() {
    setCurrentIndex((index) => Math.min(index + 1, test.questions.length - 1));
  }

  return (
    <main className="test-page">
      <section className="test-shell">
        <div className="active-test-heading">
          <p className="eyebrow">Test {test.number}</p>
          <h1>{test.title}</h1>
          <p>{test.subtitle}</p>
        </div>
        <div className="test-topbar">
          <Timer seconds={timeLeft} />
          <ProgressBar answered={answeredCount} total={test.questions.length} />
        </div>

        <div className="test-layout">
          <aside className="question-map" aria-label="Question navigation">
            <p className="map-label">Questions</p>
            <div className="map-grid">
              {test.questions.map((question, index) => {
                const answered = Boolean(answers[question.id]);
                const active = index === currentIndex;
                return (
                  <button
                    className={`map-dot ${active ? "map-active" : ""} ${answered ? "map-answered" : ""}`}
                    key={question.id}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to question ${index + 1}${answered ? ", answered" : ", not answered"}`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="test-main">
            <QuestionCard
              question={currentQuestion}
              selectedOptionId={answers[currentQuestion.id]}
              questionNumber={currentIndex + 1}
              totalQuestions={test.questions.length}
              onSelect={handleSelect}
            />

            <div className="test-controls">
              <button
                className="secondary-action"
                type="button"
                onClick={() => setCurrentIndex((index) => Math.max(index - 1, 0))}
                disabled={currentIndex === 0}
              >
                <ArrowLeft size={18} aria-hidden="true" />
                Back
              </button>
              <button
                className="secondary-action"
                type="button"
                onClick={handleSkip}
                disabled={currentIndex === test.questions.length - 1}
              >
                <SkipForward size={18} aria-hidden="true" />
                Skip
              </button>
              <button
                className="secondary-action"
                type="button"
                onClick={() => setCurrentIndex((index) => Math.min(index + 1, test.questions.length - 1))}
                disabled={currentIndex === test.questions.length - 1}
              >
                Next
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <button className="primary-action submit-action" type="button" onClick={finishTest}>
                <CheckCircle2 size={18} aria-hidden="true" />
                Submit{unansweredCount > 0 ? ` (${unansweredCount} open)` : ""}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
