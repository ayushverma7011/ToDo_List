import React, { useState } from "react";
import Header from "./components/Header";
import ToDoItem from "./components/ToDoItem";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  return (
    <div className="min-h-screen bg-slate-900 p-6 flex justify-center">
      <div className="w-full max-w-xl">
        <Header onAdd={addTodo} />

        {/* Active Tasks */}
        <h2 className="text-white text-lg font-semibold mb-3">
          🟢 Active Tasks
        </h2>
        {activeTodos.map((todo) => (
          <ToDoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        ))}

        {/* Completed Tasks */}
        {completedTodos.length > 0 && (
          <>
            <h2 className="text-gray-400 text-lg font-semibold mt-6 mb-3">
              ✅ Completed Tasks
            </h2>
            {completedTodos.map((todo) => (
              <ToDoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
