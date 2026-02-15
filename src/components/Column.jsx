import React from "react";
import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import styles from "./Column.module.css";

const Column = ({ title, status }) => {
  const { tasks } = useTasks();
  const filteredTasks = tasks.filter((task) => task.status === status);

  return (
    <div className={styles.columnContainer}>
      <h2 className={styles.columnTitle}>{title}</h2>
      {filteredTasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default Column;
