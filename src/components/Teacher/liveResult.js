import React from 'react';

const LiveResults = ({ poll, results }) => {
  if (!poll) {
    return <div className="card">No active question</div>;
  }

  const total = results ? results.reduce((a, b) => a + b, 0) : 0;

  return (
    <div className="card">
      <h3>{poll.question}</h3>
      {poll.options.map((op, i) => {
        const count = results ? results[i] : 0;
        const percent = total ? Math.round((count / total) * 100) : 0;
        return (
          <div key={i}>
            {op} — {percent}%
          </div>
        );
      })}
    </div>
  );
};

export default LiveResults;
