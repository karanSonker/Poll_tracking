import React, { useState } from 'react';

const NameEntry = ({ onSubmit }) => {
  const [name, setName] = useState('');

  return (
    <form onSubmit={e => {
      e.preventDefault();
      if (name.trim()) onSubmit(name);
    }}>
      <h2>Enter Name</h2>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button>Join</button>
    </form>
  );
};

export default NameEntry;
