import React, { useState } from 'react';

const emptyOption = () => ({
  id: Date.now() + Math.random(),
  text: '',
  isCorrect: false
});

const CreatePoll = ({ socket, disabled }) => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState([emptyOption(), emptyOption()]);
  const [duration, setDuration] = useState(60);

  const updateOption = (id, key, value) => {
    setOptions(prev =>
      prev.map(o => (o.id === id ? { ...o, [key]: value } : o))
    );
  };

  const handleSubmit = e => {
    e.preventDefault();

    const validOptions = options.filter(o => o.text.trim());
    const correctIndex = validOptions.findIndex(o => o.isCorrect);

    if (!question.trim() || validOptions.length < 2 || correctIndex === -1) return;

    socket.emit('create-poll', {
      question: question.trim(),
      options: validOptions.map(o => o.text),
      correctIndex,
      duration
    });

    setQuestion('');
    setOptions([emptyOption(), emptyOption()]);
  };

  return (
    <section className="card">
      <h2>Let’s Get Started</h2>

      <form onSubmit={handleSubmit}>
        <label>Question</label>
        <textarea
          value={question}
          maxLength={100}
          onChange={e => setQuestion(e.target.value)}
        />

        <label>Time Limit</label>
        <select value={duration} onChange={e => setDuration(Number(e.target.value))}>
          <option value={30}>30 sec</option>
          <option value={60}>60 sec</option>
          <option value={90}>90 sec</option>
        </select>

        <label>Options</label>
        {options.map((opt, i) => (
          <div key={opt.id}>
            <input
              placeholder={`Option ${i + 1}`}
              value={opt.text}
              onChange={e => updateOption(opt.id, 'text', e.target.value)}
            />
            <input
              type="radio"
              name="correct"
              checked={opt.isCorrect}
              onChange={() =>
                setOptions(prev =>
                  prev.map(o => ({ ...o, isCorrect: o.id === opt.id }))
                )
              }
            /> Correct
          </div>
        ))}

        <button type="button" onClick={() => setOptions([...options, emptyOption()])}>
          + Add Option
        </button>

        <button type="submit" disabled={disabled}>
          Ask Question
        </button>
      </form>
    </section>
  );
};

export default CreatePoll;
