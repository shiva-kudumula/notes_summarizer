import { useRef, useCallback, useEffect, useState } from "react";
import "./QuizModal.css";
import { api } from "./api";

export default function QuizModal({ questions, sourceId, quizId, onClose }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [error, setError] = useState("");
  useEffect(() => {
    if (submitted || timeLeft <= 0) return undefined;
    const timer = setInterval(() => setTimeLeft((value) => value - 1), 1000);
    return () => clearInterval(timer);
  }, [submitted, timeLeft]);
  const [key, setKey] = useState([]);
  const [saving, setSaving] = useState(false);
  const busy = useRef(false);
  const submit = useCallback(async () => {
    if (submitted || busy.current) return;
    busy.current = true;
    setSaving(true);
    setError("");
    try {
      const result = await api("/quiz/submit", {
        method: "POST",
        body: JSON.stringify({ quizId, noteId: sourceId, answers }),
      });
      setScore(result.score);
      setKey(result.key);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }, [answers, submitted, sourceId, quizId]);
  useEffect(() => {
    if (timeLeft === 0 && !submitted) submit();
  }, [timeLeft, submitted, submit]);
  return (
    <div className="quiz-backdrop">
      <section className="quiz-modal">
        <header className="quiz-header">
          <h2>Practice Quiz</h2>
          <span className="quiz-timer">{timeLeft}s</span>
        </header>
        {questions.map((question, index) => (
          <div key={index} className="quiz-question">
            <p>
              <strong>
                {index + 1}. {question.question}
              </strong>
            </p>
            {question.options.map((option) => (
              <label
                key={option}
                className={`quiz-option ${submitted && option === key[index] ? "correct" : ""} ${submitted && option === answers[index] && option !== key[index] ? "wrong" : ""}`}
              >
                <input
                  type="radio"
                  name={`question-${index}`}
                  checked={answers[index] === option}
                  disabled={submitted || saving || timeLeft === 0}
                  onChange={() => setAnswers({ ...answers, [index]: option })}
                />
                {option}
              </label>
            ))}
          </div>
        ))}
        {!submitted ? (
          <button className="quiz-btn" disabled={saving} onClick={submit}>
            {saving ? "Saving…" : "Submit"}
          </button>
        ) : (
          <div className="quiz-score">
            Score: {score} / {questions.length}
          </div>
        )}
        {error && <p className="page-error">{error}</p>}
        <button className="quiz-close" onClick={onClose}>
          Close
        </button>
      </section>
    </div>
  );
}
