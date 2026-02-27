import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';
import styles from './TaskCard.module.css';

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string; // ISO string
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  labels?: string[];
}

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const priorityColors: Record<Task['priority'], string> = {
  low: 'hsl(120, 40%, 70%)',
  medium: 'hsl(45, 80%, 70%)',
  high: 'hsl(0, 70%, 70%)',
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggleComplete, onEdit, onDelete }) => {
  return (
    <motion.div
      className={styles.card}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      <div className={styles.header} style={{ borderLeftColor: priorityColors[task.priority] }}>
        <h3 className={styles.title}>{task.title}</h3>
        <div className={styles.actions}>
          <button onClick={() => onToggleComplete(task.id)} className={styles.iconBtn} title="Toggle Complete">
            {task.completed ? <CheckCircle size={20} color="hsl(160, 80%, 50%)" /> : <CheckCircle size={20} color="gray" />}
          </button>
          <button onClick={() => onEdit(task)} className={styles.iconBtn} title="Edit">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
          </button>
          <button onClick={() => onDelete(task.id)} className={styles.iconBtn} title="Delete">
            <XCircle size={20} color="hsl(0, 70%, 60%)" />
          </button>
        </div>
      </div>
      {task.description && <p className={styles.description}>{task.description}</p>}
      <div className={styles.footer}>
        {task.dueDate && <span className={styles.due}>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
        {task.labels && task.labels.length > 0 && (
          <div className={styles.labels}>
            {task.labels.map((label) => (
              <span key={label} className={styles.label}>
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
