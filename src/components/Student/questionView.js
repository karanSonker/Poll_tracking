import React, { useEffect, useState } from 'react';

const QuestionView = ({ poll, onSubmit }) => {
  const [selected, setSelected] = useState(null);
  const [time, setTime] = useState(
    Math.floor((poll.expiresAt - Date.now()) / 1000)
  );

  useEffect(() => {
    const t = setInterval(() => {
      setTime(Math.max(0, Math.floor((poll.expiresAt - Date.now()) / 1000)));
    }, 1000);
    return () => clearInterval(t);
  }, [poll]);

  return (
    <div className="card">
      <h3>{poll.question}</h3>
      <p>Time left: {time}s</p>

      {poll.options.map((op, i) => (
        <label key={i}>
          <input
            type="radio"
            checked={selected === i}
            onChange={() => setSelected(i)}
          />
          {op}
        </label>
      ))}

      <button onClick={() => selected !== null && onSubmit(selected)}>
        Submit
      </button>
    </div>
  );
};

export default QuestionView;
