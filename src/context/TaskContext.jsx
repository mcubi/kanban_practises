import { createContext, useContext, useEffect, useState } from "react";

// Crear el contexto
const TaskContext = createContext();

// Crear el Provider
export const TaskProvider = ({ children }) => {
  // Estado de todas las tareas
  const [tasks, setTasks] = useState(() => {
    // Leer tareas guardadas en localStorage al cargar la app
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });

  // Guardar tareas en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Función para añadir una tarea
  const addTask = (task) => {
    setTasks([...tasks, task]); // nunca mutamos el array original
  };

  // Función para borrar una tarea
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Función para mover una tarea a otro estado
  const moveTask = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
};

// Hook personalizado para usar el contexto más fácil
export const useTasks = () => useContext(TaskContext);
