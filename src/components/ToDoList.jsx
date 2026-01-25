import React, { useState } from "react";

function ToDoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (!editText.trim()) return;

    onEdit(todo.id, editText); // ✅ Works now
    setIsEditing(false);
  };

  return (
    <div
      className={`p-4 rounded-xl mb-3 transition-all
        ${
          todo.completed
            ? "bg-slate-800 border border-green-500/30 opacity-80"
            : "bg-slate-900 hover:bg-slate-800"
        }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="w-5 h-5 accent-green-500"
          />

          {isEditing ? (
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="bg-transparent border-b border-blue-500 outline-none text-white flex-1"
            />
          ) : (
            <span
              className={`text-lg ${
                todo.completed
                  ? "line-through text-gray-400"
                  : "text-white"
              }`}
            >
              {todo.text}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          {!todo.completed && (
            isEditing ? (
              <button
                onClick={handleSave}
                className="px-3 py-1 bg-green-600 text-white rounded"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                Edit
              </button>
            )
          )}

          <button
            onClick={() => onDelete(todo.id)}
            className="px-3 py-1 bg-red-600 text-white rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ToDoItem;
