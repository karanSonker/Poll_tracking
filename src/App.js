import React, { useState } from 'react';
import { socket } from './Socket';
import TeacherDashboard from './components/Teacher/teacher'
import StudentInterface from './components/Student/student';
import "./index.css";
import "./styles/teacher.css";
import "./styles/student.css";
import "./styles/chat.css";
import "./styles/result.css";


function App() {
  const [role, setRole] = useState(null);

  if (!role) {
    return (
      <div style={{ padding: 40 }}>
        <h1>Live Polling System</h1>
        <button onClick={() => setRole('student')}>I'm a Student</button>
        <button onClick={() => setRole('teacher')}>I'm a Teacher</button>
      </div>
    );
  }

  return role === 'teacher'
    ? <TeacherDashboard socket={socket} />
    : <StudentInterface socket={socket} />;
}

export default App;
