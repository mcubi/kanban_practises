# Gestor de Tareas Kanban

Aplicación web de gestión de tareas estilo Kanban desarrollada con **React**, **Context API** y **CSS Modules**.  
Permite añadir, mover y borrar tareas con prioridad, manteniendo la persistencia en el navegador.

---

## Características

- Añadir tareas con título, descripción y prioridad (Alta, Media, Baja)
- Visualización en 3 columnas:
  - Pendientes
  - En Progreso
  - Completadas
- Mover tareas entre columnas
- Borrar tareas
- Persistencia de tareas usando **localStorage**
- Autenticación OAuth (Sin un panel fijo de google, a tener en cuenta)

---

![alt text](image.png)

---

## Tecnologías

- React 18
- Context API
- CSS Modules
- Custom Hook (`useForm`)
- Vite
- jwt-decode

---

## Instalación

```bash
git clone <url-del-repositorio>
cd gestor-tareas
npm install
npm run dev
```
