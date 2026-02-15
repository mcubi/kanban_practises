import React from "react";
import { useTasks } from "../context/TaskContext";
import styles from "./TaskCard.module.css";

const TaskCard = ({ task }) => {
  const { deleteTask, moveTask } = useTasks();

  const priorityClass =
    task.priority === "Alta"
      ? styles.cardHigh
      : task.priority === "Media"
        ? styles.cardMedium
        : styles.cardLow;

  return (
    <div className={`${styles.card} ${priorityClass}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>
        <strong>Prioridad:</strong> {task.priority}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "10px",
        }}
      >
        <button
          className={`${styles.button} ${styles.delete}`}
          onClick={() => deleteTask(task.id)}
        >
          🗑 Borrar
        </button>
        <div>
          {task.status !== "todo" && (
            <button
              className={`${styles.button} ${styles.move}`}
              onClick={() =>
                moveTask(
                  task.id,
                  task.status === "progress" ? "todo" : "progress",
                )
              }
            >
              ⬅
            </button>
          )}
          {task.status !== "done" && (
            <button
              className={`${styles.button} ${styles.move}`}
              onClick={() =>
                moveTask(task.id, task.status === "todo" ? "progress" : "done")
              }
            >
              ➡
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
