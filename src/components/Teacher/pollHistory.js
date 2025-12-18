import React from 'react';

const PollResults = ({ poll, results }) => {
  if (!poll || !results) return null;

  const totalVotes = results.reduce((a, b) => a + b, 0);

  return (
    <div className="poll-results">
      <h3 className="question">{poll.question}</h3>

      {poll.options.map((option, index) => {
        const votes = results[index] || 0;
        const percent = totalVotes
          ? Math.round((votes / totalVotes) * 100)
          : 0;

        return (
          <div key={index} className="result-row">
            <div className="option-label">
              <span className="option-index">{index + 1}</span>
              <span>{option}</span>
            </div>

            <div className="progress-wrapper">
              <div
                className="progress-bar"
                style={{ width: `${percent}%` }}
              />
              <span className="percent">{percent}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PollResults;
