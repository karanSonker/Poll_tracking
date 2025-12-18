import React, { useEffect, useState } from 'react';

const ChatPopup = ({ socket }) => {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    socket.on('chat-message', msg => {
      setMsgs(prev => [...prev, msg]);
    });
    return () => socket.off('chat-message');
  }, [socket]);

  const send = e => {
    e.preventDefault();
    if (!text.trim()) return;
    socket.emit('chat-message', { text });
    setText('');
  };

  return open ? (
    <div className="chat-box">
      {msgs.map((m, i) => (
        <div key={i}>{m.text}</div>
      ))}
      <form onSubmit={send}>
        <input value={text} onChange={e => setText(e.target.value)} />
        <button>Send</button>
      </form>
      <button onClick={() => setOpen(false)}>Close</button>
    </div>
  ) : (
    <button onClick={() => setOpen(true)}>Chat</button>
  );
};

export default ChatPopup;
