import React, { useState } from "react";
import Answer from "./Answer";

function getRandomNumber() {
  return Math.floor(Math.random() * 20) + 1;
}

function MathQuiz() {
  const [score, setScore] = useState(0);
  const [a, setA] = useState(() => getRandomNumber());
  const [b, setB] = useState(() => getRandomNumber());
  const [feedback, setFeedback] = useState("");

  const updatePoints = (isCorrect) => {
    if (isCorrect) {
      setScore((prevScore) => prevScore + 1);
      setFeedback("Верно! +1 балл");
    } else {
      setScore((prevScore) => prevScore - 1);
      setFeedback(`Неверно! Правильный ответ был: ${a + b} (-1 балл)`);
    }

    setA(getRandomNumber());
    setB(getRandomNumber());
  };

  return (
    <div className="quiz-card">
      <div className="score-badge">
        Текущий счёт: <span>{score}</span>
      </div>

      <div className="task-box">
        <p className="task-label">Решите пример:</p>
        <div className="task-equation">
          {a} + {b} = ?
        </div>
      </div>

      <Answer a={a} b={b} updatePoints={updatePoints} />

      {feedback && (
        <p
          className={`feedback-msg ${feedback.startsWith("Верно") ? "correct" : "wrong"}`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
}

export default MathQuiz;
