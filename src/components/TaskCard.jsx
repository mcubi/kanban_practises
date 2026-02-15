import React from "react";
import { useTasks } from "../context/TaskContext";
import styles from "./TaskCard.module.css";

const TaskCard = ({ task }) => {
  const { deleteTask, moveTask } = useTasks();

  const handleMoveLeft = () => {
    if (task.status === "progress") moveTask(task.id, "todo");
    if (task.status === "done") moveTask(task.id, "progress");
  };

  const handleMoveRight = () => {
    if (task.status === "todo") moveTask(task.id, "progress");
    if (task.status === "progress") moveTask(task.id, "done");
  };

  const priorityClass =
    task.priority === "Alta"
      ? styles.high
      : task.priority === "Media"
        ? styles.medium
        : styles.low;

  return (
    <div className={`${styles.card} ${priorityClass}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p className={styles.author}>Autor: {task.author}</p>
      <div className={styles.actions}>
        <button onClick={handleMoveLeft} disabled={task.status === "todo"}>
          ⬅
        </button>
        <button onClick={handleMoveRight} disabled={task.status === "done"}>
          ➡
        </button>
        <button onClick={() => deleteTask(task.id)}>🗑</button>
      </div>
    </div>
  );
};

export default TaskCard;
