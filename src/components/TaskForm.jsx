import React from "react";
import { useTasks } from "../context/TaskContext";
import { useAuth } from "../context/AuthContext";
import useForm from "../hooks/useForm";
import styles from "./TaskForm.module.css";

const TaskForm = () => {
  const { addTask } = useTasks();
  const { user } = useAuth();

  const { values, handleChange, resetForm } = useForm({
    title: "",
    description: "",
    priority: "Media",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!values.title.trim()) return;

    addTask({
      ...values,
      status: "todo",
      id: Date.now(),
      author: user.name,
    });

    resetForm();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Título de la tarea"
        value={values.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Descripción"
        value={values.description}
        onChange={handleChange}
      />
      <select name="priority" value={values.priority} onChange={handleChange}>
        <option value="Alta">Alta</option>
        <option value="Media">Media</option>
        <option value="Baja">Baja</option>
      </select>
      <button type="submit">Añadir Tarea</button>
    </form>
  );
};

export default TaskForm;
