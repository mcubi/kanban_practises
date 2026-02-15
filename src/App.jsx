import React from "react";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";
import styles from "./App.module.css";

const App = () => {
  return (
    <div className={styles.appContainer}>
      <h1 className={styles.title}>Gestor de Tareas Kanban</h1>
      <TaskForm />
      <div className={styles.board}>
        <Column title="Pendientes" status="todo" />
        <Column title="En Progreso" status="progress" />
        <Column title="Completadas" status="done" />
      </div>
    </div>
  );
};

export default App;
