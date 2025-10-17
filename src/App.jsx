
import React, { useState } from 'react';
import './App.css';

function App() {
    const [form, setForm] = useState({ name: '', age: '', studentClass: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="App">
            <h2>Student Form</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="age">Age:</label>
                <input
                    type="number"
                    id="age"
                    name="age"
                    value={form.age}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="studentClass">Class:</label>
                <input
                    type="text"
                    id="studentClass"
                    name="studentClass"
                    value={form.studentClass}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Submit</button>
            </form>
            {submitted && (
                <div style={{ marginTop: '1em' }}>
                    <h3>Submitted Data:</h3>
                    <p>Name: {form.name}</p>
                    <p>Age: {form.age}</p>
                    <p>Class: {form.studentClass}</p>
                </div>
            )}
        </div>
    );
}

export default App;