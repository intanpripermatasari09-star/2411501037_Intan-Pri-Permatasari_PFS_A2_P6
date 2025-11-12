import React, { useState } from 'react';

// Props yang diterima adalah addTask dari App.js
function TaskForm({ addTask }) {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!task.trim()) return; // Validasi input kosong

        // Panggil fungsi yang diterima dari parent
        addTask(task, priority);

        // Reset form
        setTask('');
        setPriority('Medium');
    };

    return (
        <div className="card mb-4">
            <div className="card-body p-3">
                <form onSubmit={handleSubmit} className="d-flex align-items-center">
                    <div className="flex-grow-1 me-2">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Task"
                            value={task}
                            onChange={(e) => setTask(e.target.value)}
                        />
                    </div>
                    <div className="me-2">
                        <select
                            className="form-select"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary text-nowrap">
                        + Add Task
                    </button>
                </form>
            </div>
        </div>
    );
}

export default TaskForm;