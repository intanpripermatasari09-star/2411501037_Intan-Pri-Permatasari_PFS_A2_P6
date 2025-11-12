import React, { useState } from 'react';
import { Trash, PencilSquare, Save, XCircle } from 'react-bootstrap-icons';

// FUNGSI BARU: Untuk menentukan kelas CSS status lingkaran
const getStatusClasses = (status) => {
    switch (status.toLowerCase()) {
        case 'to do': return 'status-todo'; // Lingkaran kosong
        case 'in progress': return 'status-in-progress'; // Lingkaran berputar
        case 'done': return 'status-done'; // Lingkaran terisi
        default: return 'status-todo';
    }
};

const getPriorityBadge = (priority) => {
    switch (priority.toLowerCase()) {
        case 'high': return 'badge bg-danger';
        case 'medium': return 'badge bg-warning text-dark';
        case 'low': return 'badge bg-success';
        default: return 'badge bg-secondary';
    }
};

// --- Komponen Item Tugas
const TaskItem = ({ task, deleteTask, toggleStatus, toggleEditMode, editTask }) => {
    const [newTask, setNewTask] = useState(task.task);
    const [newPriority, setNewPriority] = useState(task.priority);

    const handleEditSubmit = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        editTask(task.id, newTask, newPriority);
    };

    // FUNGSI UNTUK MENGGANTI STATUS SAAT STATUS AREA DIKLIK
    const handleStatusClick = () => {
        let nextStatus;
        // Logic rotasi status: To Do -> In Progress -> Done -> To Do
        if (task.status === 'To Do') nextStatus = 'In Progress';
        else if (task.status === 'In Progress') nextStatus = 'Done';
        else nextStatus = 'To Do';
        toggleStatus(task.id, nextStatus);
    };

    // Render Form Edit jika isEditing true
    if (task.isEditing) {
        return (
            <li className="list-group-item d-flex align-items-center bg-light">
                <form onSubmit={handleEditSubmit} className="d-flex w-100 align-items-center">
                    <div className="flex-grow-1 me-2">
                        <input
                            type="text"
                            className="form-control form-control-sm"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                        />
                    </div>
                    <div className="me-2">
                        <select
                            className="form-select form-select-sm"
                            value={newPriority}
                            onChange={(e) => setNewPriority(e.target.value)}
                        >
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-success btn-sm me-2"><Save size={14} /></button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => toggleEditMode(task.id)}><XCircle size={14} /></button>
                </form>
            </li>
        );
    }

    // Render Tampilan Biasa Read Mode
    return (
        <li className="list-group-item d-flex align-items-center py-3">

            {/* KOLOM TASK (col-4) */}
            <div className="col-4">
                <p className="mb-0">
                    <span className="text-muted small d-block">Task</span>
                    {task.task}
                </p>
            </div>

            {/* KOLOM PRIORITY (col-2) */}
            <div className="col-2 text-center">
                <p className="mb-0">
                    <span className="text-muted small d-block">Priority</span>
                    {/* Menggunakan kelas CSS Kustom untuk styling text Priority */}
                    <span className={`priority-text-${task.priority}`}>{task.priority}</span>
                </p>
            </div>

            {/* PERUBAHAN UTAMA: Kolom Status Gabungan (col-3) */}
            <div
                className="col-3 d-flex align-items-center justify-content-center"
                onClick={handleStatusClick}
                style={{ cursor: 'pointer' }}
            >
                {/* 1. Status Teks */}
                <p className="mb-0 me-2">
                    <span className="badge bg-secondary">{task.status}</span>
                </p>
                {/* 2. Status Lingkaran */}
                <div
                    className={`status-indicator ${getStatusClasses(task.status)}`}
                ></div>
            </div>

            {/* KOLOM TOMBOL AKSI (col-3) */}
            <div className="col-3 text-end">
                {/* Tombol Edit */}
                <button
                    className="btn btn-outline-info btn-sm me-2"
                    onClick={() => {
                        setNewTask(task.task);
                        setNewPriority(task.priority);
                        toggleEditMode(task.id);
                    }}
                >
                    <PencilSquare size={14} />
                </button>
                {/* Tombol Delete */}
                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteTask(task.id)}
                >
                    <Trash size={14} />
                </button>
            </div>
        </li>
    );
};

// --- Komponen Utama TaskList ---
function TaskList({ tasks, deleteTask, toggleStatus, toggleEditMode, editTask }) {
    return (
        <div className="card">
            <ul className="list-group list-group-flush">
                {/* Mapping Untuk Perulangan Daftar Tugas */}
                {tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        deleteTask={deleteTask}
                        toggleStatus={toggleStatus}
                        toggleEditMode={toggleEditMode}
                        editTask={editTask}
                    />
                ))}
            </ul>
        </div>
    );
}

export default TaskList;