import { useState, useEffect } from 'react';
import { Task } from '../components/TaskCard';

const STORAGE_KEY = 'todo_tasks';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);

    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setTasks(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to parse tasks from storage', e);
            }
        }
    }, []);

    // Persist to localStorage whenever tasks change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task: Omit<Task, 'id' | 'completed'>) => {
        const newTask: Task = {
            ...task,
            id: crypto.randomUUID(),
            completed: false,
        };
        setTasks((prev) => [...prev, newTask]);
    };

    const updateTask = (updated: Task) => {
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    };

    const deleteTask = (id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    const toggleComplete = (id: string) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
        );
    };

    return { tasks, addTask, updateTask, deleteTask, toggleComplete };
};
