import React, { useState } from "react";

function Answer({ a, b, updatePoints }) {
  const [userAnswer, setUserAnswer] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (userAnswer.trim() === "") return;

    const numericAnswer = Number(userAnswer);
    const isCorrect = numericAnswer === a + b;

    updatePoints(isCorrect);
    setUserAnswer("");
  };

  return (
    <form className="answer-form" onSubmit={handleSubmit}>
      <input
        type="number"
        className="answer-input"
        placeholder="Введите ответ..."
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        required
      />
      <button type="submit" className="submit-btn">
        Проверить
      </button>
    </form>
  );
}

export default Answer;
