import  { React, useState } from 'react';
import Header from './components/Header';
import ToDoList from './components/ToDoList';

function App() {
  const [todos, setTodos] = useState([]); 

  const addTodo= (text)=>{
    const newTodo= {id: Date.now(), text, completed: false};
    setTodos([...todos, newTodo]); 
  };
  const toggleComplete= (id)=>{
    setTodos(todos.map(todo=>
      todo.id=== id ? {...todo, completed: !todo.completed}: todo
    ));
  };
  const deleteTodo= (id)=>{
    setTodos(todos.filter(todo=> todo.id !== id));
  };
  const editTodo= (id, newText)=>{
    setTodos(todos.map(todo=>
      todo.id=== id? {...todo, text: newText}: todo
    ));
  };
  return (
    <div className='max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-xl'>
      <Header onAdd= {addTodo} />
      <ToDoList
        todos= {todos}
        onToggle= {toggleComplete}
        onDelete= {deleteTodo}
        onEdit= {editTodo}
      />
    </div>

  );
}

export default App;