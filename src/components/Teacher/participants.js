import React, { useEffect, useState } from 'react';

const TeacherChatParticipants = ({ socket }) => {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [participants, setParticipants] = useState([]);
  const [notification, setNotification] = useState(false);

  useEffect(() => {
    socket.on('chat-message', msg => {
      setMessages(prev => [...prev, msg]);
      if (msg.from !== 'Teacher') setNotification(true);
    });

    socket.on('students-list', list => setParticipants(list));

    return () => {
      socket.off('chat-message');
      socket.off('students-list');
    };
  }, [socket]);

  const sendMessage = e => {
    e.preventDefault();
    if (!text.trim()) return;
    socket.emit('chat-message', { text });
    setMessages(prev => [...prev, { from: 'Teacher', text }]);
    setText('');
  };

  const kickStudent = id => socket.emit('kick-student', id);

  const switchTab = tab => {
    setActiveTab(tab);
    if (tab === 'chat') setNotification(false);
  };

  return (
    <div className="teacher-panel card">
      <div className="tabs-header">
        <button
          className={activeTab === 'chat' ? 'active' : ''}
          onClick={() => switchTab('chat')}
        >
          Chat {notification && '🔔'}
        </button>
        <button
          className={activeTab === 'participants' ? 'active' : ''}
          onClick={() => switchTab('participants')}
        >
          Participants
        </button>
      </div>

      <div className="tabs-body">
        {activeTab === 'chat' && (
          <div className="chat-tab">
            <div className="messages">
              {messages.map((m, i) => (
                <div key={i} className={`bubble ${m.from === 'Teacher' ? 'left' : 'right'}`}>
                  <strong>{m.from}:</strong> {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={sendMessage}>
              <input value={text} onChange={e => setText(e.target.value)} placeholder="Type your message..." />
              <button type="submit">Send</button>
            </form>
          </div>
        )}

        {activeTab === 'participants' && (
          <div className="participants-tab">
            {participants.length === 0 ? (
              <p>No students connected.</p>
            ) : (
              participants.map(p => (
                <div key={p.id} className="participant-row">
                  <span>{p.name}</span>
                  <button onClick={() => kickStudent(p.id)}>Remove</button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherChatParticipants;
