import React from 'react';

const ResultsView = ({ poll, results }) => {
  if (!results) return null;
  const total = results.reduce((a, b) => a + b, 0);

  return (
    <div className="card">
      {poll?.options.map((op, i) => (
        <div key={i}>
          {op}: {total ? Math.round((results[i] / total) * 100) : 0}%
        </div>
      ))}
    </div>
  );
};

export default ResultsView;
