import React, { useEffect, useState } from 'react';

const SharedChat = ({ socket, userName, isTeacher }) => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [activeTab, setActiveTab] = useState('chat'); // chat | participants
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    socket.on('chat-message', msg => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on('students-list', list => {
      setParticipants(list);
    });

    socket.on('kicked-out', () => {
      alert('You have been removed by the teacher');
      window.location.reload();
    });

    return () => {
      socket.off('chat-message');
      socket.off('students-list');
      socket.off('kicked-out');
    };
  }, [socket]);

  const sendMessage = e => {
    e.preventDefault();
    if (!text.trim()) return;
    socket.emit('chat-message', { text });
    setText('');
  };

  const kickStudent = id => {
    socket.emit('kick-student', id);
  };

  return (
    <div className="shared-chat card">
      {/* Tabs */}
      <div className="chat-tabs">
        <button
          className={activeTab === 'chat' ? 'active' : ''}
          onClick={() => setActiveTab('chat')}
        >
          Chat
        </button>
        <button
          className={activeTab === 'participants' ? 'active' : ''}
          onClick={() => setActiveTab('participants')}
        >
          Participants ({participants.length})
        </button>
      </div>

      {/* CHAT PANEL */}
      {activeTab === 'chat' && (
        <>
          <div className="chat-window">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-bubble ${
                  msg.from === 'Teacher'
                    ? 'teacher'
                    : msg.from === userName
                    ? 'self'
                    : 'student'
                }`}
              >
                <strong>{msg.from}:</strong> {msg.text}
              </div>
            ))}
          </div>

          <form onSubmit={sendMessage} className="chat-input-form">
            <input
              type="text"
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Type a message..."
            />
            <button type="submit">Send</button>
          </form>
        </>
      )}

      {/* PARTICIPANTS PANEL */}
      {activeTab === 'participants' && (
        <div className="participants-panel">
          {participants.length === 0 && <p>No students joined</p>}

          {participants.map(p => (
            <div key={p.id} className="participant-row">
              <span>{p.name}</span>

              {isTeacher && (
                <button
                  className="kick-btn"
                  onClick={() => kickStudent(p.id)}
                >
                  Kick
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SharedChat;
