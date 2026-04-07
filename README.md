# Task Manager App

A full-stack task management application built with **React**, **TypeScript**, **Spring Boot**, and **PostgreSQL**.

This project allows users to create, view, update, and delete tasks through a modern modal-based interface. It was built to practice full-stack CRUD development, frontend-backend integration, and clean component-based UI design.

---

## Features

- View all tasks
- Add a new task
- Edit an existing task
- Delete a task with confirmation dialog
- Update task status (`TODO`, `IN_PROGRESS`, `DONE`)
- Responsive task list UI
- Modal-based create and edit flow
- Backend API tested with Postman

---

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

### Backend
- Java
- Spring Boot
- Spring Data JPA
- PostgreSQL

Typical layered structure:
-Controller
-Service
-Repository
-Entity

### Tools
- Postman
- VS Code
- IntelliJ IDEA
- Git & GitHub

---

## Project Structure

### Frontend
```bash
src/
  components/
    AddTaskDialog.tsx
    EditTaskDialog.tsx
    TaskHeader.tsx
    TaskItem.tsx
    TaskList.tsx
    ui/
  types/
    task.ts
  App.tsx