import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';

export default function StudentForm({ name, age, studentClass }) {

    return (
        <div>
            <Router>
                <p>Student Name: {name}</p>
                <p>Student Age: {age}</p>
                <p>Student Class: {studentClass}</p>

                <Routes>
                    <Route path="/student-form" element={<h1>Student Form Component</h1>} />
                </Routes>
            </Router>
        </div>
    );
}
