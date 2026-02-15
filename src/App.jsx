import React from "react";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";
import Header from "./components/Header";
import { useAuth } from "./context/AuthContext";
import useGoogleOneTap from "./hooks/useAuth";
import styles from "./App.module.css";

const GOOGLE_CLIENT_ID =
  "428326947764-5pkkn9dlir0spnkbrehhg3g8ed1j10qg.apps.googleusercontent.com";

const App = () => {
  const { user } = useAuth();

  // Inicializar Google One Tap
  useGoogleOneTap(GOOGLE_CLIENT_ID);

  if (!user) {
    return (
      <div className={styles.appContainer}>
        <h1 className={styles.title}>Por favor, inicia sesión con Google</h1>
      </div>
    );
  }

  return (
    <div className={styles.appContainer}>
      <Header />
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
