import React from "react";
import useForm from "../hooks/useForm";
import { useTasks } from "../context/TaskContext";
import styles from "./TaskForm.module.css";

const TaskForm = () => {
  const { addTask } = useTasks();
  const { values, handleChange, resetForm } = useForm({
    title: "",
    description: "",
    priority: "Media",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask({
      id: Date.now(),
      ...values,
      status: "todo",
    });
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <input
        name="title"
        placeholder="Título"
        value={values.title}
        onChange={handleChange}
        required
        className={styles.input}
      />
      <textarea
        name="description"
        placeholder="Descripción"
        value={values.description}
        onChange={handleChange}
        className={`${styles.textarea} ${styles.input}`}
      />
      <select
        name="priority"
        value={values.priority}
        onChange={handleChange}
        className={styles.select}
      >
        <option>Alta</option>
        <option>Media</option>
        <option>Baja</option>
      </select>
      <button type="submit" className={styles.button}>
        Añadir Tarea
      </button>
    </form>
  );
};

export default TaskForm;
