import React, { useState } from 'react';
import { Task } from '../components/TaskCard';
import styles from './AddTaskForm.module.css';

interface AddTaskFormProps {
    onAdd: (task: Omit<Task, 'id' | 'completed'>) => void;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState<Task['priority']>('medium');
    const [labels, setLabels] = useState(''); // comma separated

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        const labelArray = labels
            .split(',')
            .map((l) => l.trim())
            .filter(Boolean);
        onAdd({
            title: title.trim(),
            description: description.trim() || undefined,
            dueDate: dueDate || undefined,
            priority,
            labels: labelArray.length ? labelArray : undefined,
        });
        // reset fields
        setTitle('');
        setDescription('');
        setDueDate('');
        setPriority('medium');
        setLabels('');
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input
                className={styles.input}
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <textarea
                className={styles.textarea}
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <div className={styles.row}>
                <input
                    type="date"
                    className={styles.input}
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />
                <select
                    className={styles.select}
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Task['priority'])}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
                <input
                    className={styles.input}
                    placeholder="Labels (comma separated)"
                    value={labels}
                    onChange={(e) => setLabels(e.target.value)}
                />
            </div>
            <button type="submit" className={styles.submitBtn}>Add Task</button>
        </form>
    );
};
