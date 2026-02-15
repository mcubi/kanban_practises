import React from "react";
import { useAuth } from "../context/AuthContext";
import styles from "./Header.module.css";

const Header = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <header className={styles.header}>
      <h1>Gestor de Tareas Kanban</h1>
      <div className={styles.userInfo}>
        <img src={user.picture} alt={user.name} className={styles.userImage} />
        <span>{user.name}</span>
        <button className={styles.logoutButton} onClick={logout}>
          Cerrar Sesión
        </button>
      </div>
    </header>
  );
};

export default Header;
