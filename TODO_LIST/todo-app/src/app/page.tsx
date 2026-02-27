'use client';

import { useState } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { AddTaskForm } from '@/components/AddTaskForm';
import { TaskCard, Task } from '@/components/TaskCard';
import { EditTaskModal } from '@/components/EditTaskModal';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './page.module.css';

export default function Home() {
  const { tasks, addTask, deleteTask, toggleComplete, updateTask } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = (updatedTask: Task) => {
    updateTask(updatedTask);
    setIsEditModalOpen(false);
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={styles.title}
        >
          My Tasks
        </motion.h1>
        <p className={styles.subtitle}>Stay organized and productive</p>
      </header>

      <section className={styles.formSection}>
        <AddTaskForm onAdd={addTask} />
      </section>

      <section className={styles.listSection}>
        <div className={styles.stats}>
          <span>{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} total</span>
          <span>{tasks.filter(t => t.completed).length} completed</span>
        </div>

        <div className={styles.taskList}>
          <AnimatePresence mode='popLayout'>
            {tasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={styles.emptyState}
              >
                No tasks yet. Add one to get started!
              </motion.div>
            ) : (
              tasks.sort((a, b) => {
                const pMap = { high: 0, medium: 1, low: 2 };
                return pMap[a.priority] - pMap[b.priority];
              }).map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleComplete={toggleComplete}
                  onDelete={deleteTask}
                  onEdit={handleEditClick}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </section>

      <EditTaskModal
        task={editingTask}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveEdit}
      />
    </main>
  );
}
