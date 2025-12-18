import React, { useEffect, useState } from 'react';
import CreatePoll from './createPoll';
import LiveResults from './liveResult';
import PollResults from './pollHistory';
import SharedChat from '../Chat/sharedChat';

const TeacherDashboard = ({ socket }) => {
  const [currentPoll, setCurrentPoll] = useState(null);
  const [results, setResults] = useState(null);
  const [canCreatePoll, setCanCreatePoll] = useState(true);
  const [history, setHistory] = useState([]);
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    socket.emit('join-as-teacher');

    socket.on('poll-state', state => {
      setCurrentPoll(state.currentPoll);
      setResults(state.results);
      setCanCreatePoll(state.canCreatePoll);
    });

    socket.on('student-count-updated', count => setStudentCount(count));

    socket.on('new-question', poll => {
      setCurrentPoll(poll);
      setResults(null);
      setCanCreatePoll(false);
    });

    socket.on('live-results-update', payload => setResults(payload.results));

    socket.on('poll-ended', snapshot => {
      setCurrentPoll(null);
      setResults(snapshot.results);
      setCanCreatePoll(true);
    });

    socket.on('poll-history', list => setHistory(list));

    return () => {
      socket.off('poll-state');
      socket.off('student-count-updated');
      socket.off('new-question');
      socket.off('live-results-update');
      socket.off('poll-ended');
      socket.off('poll-history');
    };
  }, [socket]);

  const loadHistory = () => socket.emit('get-poll-history');

  return (
    <div className="teacher-page">
      <header>
        <h1>Live Poll</h1>
        <span>Students: {studentCount}</span>
      </header>

      <div className="main-grid">
        <CreatePoll socket={socket} disabled={!canCreatePoll} />
        <LiveResults poll={currentPoll} results={results} />
      </div>

      <div className="bottom-grid">
        <PollResults history={history} onRefresh={loadHistory} />
      </div>
             <SharedChat socket={socket} userName="Teacher" isTeacher={true} />

    </div>
  );
};

export default TeacherDashboard;
