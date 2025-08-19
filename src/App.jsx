import React, { useState } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');

  const handleAddStudent = () => {
    if (name.trim() === '' || course.trim() === '') return;

    const newStudent = {
      id: Date.now(),
      name,
      course
    };

    setStudents([...students, newStudent]);
    setName('');
    setCourse('');
  };

  const handleDeleteStudent = (id) => {
    const updatedStudents = students.filter(student => student.id !== id);
    setStudents(updatedStudents);
  };

  return (
    <div className="App">
      <h1>Student Directory</h1>
      <div className="form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <button onClick={handleAddStudent}>Add</button>
      </div>

      <div className="cards-container">
        {students.map(student => (
          <div className="student-card" key={student.id}>
            <h3>{student.name}</h3>
            <p>{student.course}</p>
            <button className="delete-btn" onClick={() => handleDeleteStudent(student.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
