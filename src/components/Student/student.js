import React, { useEffect, useState } from 'react';
import NameEntry from './nameEntry';
import QuestionView from './questionView';
import ResultsView from './resultView';
import ChatPopup from '../Chat/chat';
import SharedChat from '../Chat/sharedChat';

const StudentInterface = ({ socket }) => {
  const [joined, setJoined] = useState(false);
  const [poll, setPoll] = useState(null);
  const [results, setResults] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [studentName, setStudentName] = useState(''); // store student name

  useEffect(() => {
    socket.on('joined-successfully', () => setJoined(true));
    socket.on('new-question', p => {
      setPoll(p);
      setResults(null);
      setAnswered(false);
    });
    socket.on('live-results-update', data => {
      setResults(data.results);
    });
    socket.on('poll-ended', snap => {
      setResults(snap.results);
      setPoll(null);
    });

    return () => {
      socket.off('joined-successfully');
      socket.off('new-question');
      socket.off('live-results-update');
      socket.off('poll-ended');
    };
  }, [socket]);

  const handleJoin = (name) => {
    setStudentName(name);               // save name in state
    socket.emit('join-as-student', name);
  };

  if (!joined) return <NameEntry onSubmit={handleJoin} />;

  return (
    <div>
      {poll && !answered ? (
        <QuestionView
          poll={poll}
          onSubmit={idx => {
            setAnswered(true);
            socket.emit('submit-answer', { pollId: poll.id, optionIndex: idx });
          }}
        />
      ) : results ? (
        <ResultsView poll={poll} results={results} />
      ) : (
        <p>Waiting for poll...</p>
      )}

      {/* Chat for students */}
      {/* <ChatPopup socket={socket} /> */}
      <SharedChat socket={socket} userName={studentName} isTeacher={false} />
    </div>
  );
};

export default StudentInterface;
