"use client";

import { useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import TodoFilter from "../components/TodoFilter";
import TodoStats from "../components/TodoStats";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  function handleAddTodo(text) {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    
    setTodos([...todos, newTodo]);
    console.log("Added item: ", newTodo);
  }

  function handleToggleTodo(id) {
  setTodos(
    todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    }),
  );
}

function handleDeleteTodo(id) {
  setTodos(todos.filter((todo) => todo.id !== id));
}

const filteredTodos = todos.filter((todo) => {
  if (filter === "active") return !todo.completed;
  if (filter === "completed") return todo.completed;
  return true; // "all"
});

  return (
    <main className="todo-app">
      <h1>Todo App</h1>
      <TodoForm onAddTodo={handleAddTodo} />
      <TodoFilter filter={filter} onFilterChange={setFilter} />
      <TodoList todos={filteredTodos} onToggle={handleToggleTodo} onDelete={handleDeleteTodo} />
      <TodoStats todos={todos} />
    </main>
  );
}
