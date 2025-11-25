import React, { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  // Think about what each function needs to do
  // How do you get the value from the event?
  // How do you update the state?
  const handleInputChange = (e) => {
    setNewTodo(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newTodo.trim() === "") return;

    const todoObject = {
      id: Date.now(),
      text: newTodo,
      completed: false
    };

    setTodos([...todos, todoObject])
    setNewTodo('');
  // How do you prevent the default form behavior?
  // How do you check if the input is not empty?
  // How do you create a new todo object?
  // How do you add it to the todos array?
  // How do you clear the input?
  };

  const deleteTodo = (id) => {
    const filterTodo = todos.filter((todo) => todo.id !== id);
    setTodos(filterTodo);
  };

  const remaining = todos.filter((todo) => !todo.completed).length;


  return (
    <div className='container-fluid todoList'>
      <h1>My Todo List</h1>
      
      {/* Form section */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTodo}
          onChange={handleInputChange}
          placeholder="Add a new todo..."
        />
        <button className='btn btn-primary' type="submit">Add Todo</button>
      </form>

      <ul className='tasks'>
        <h2>My Tasks</h2>
        {todos.map((todo) => (
          <li key={todo.id}>
            <p>{todo.text}</p>
            <button className='btn btn-danger' onClick={() => deleteTodo(todo.id)}>Delete Task</button>
          </li>

        ))}
      </ul>

      <p>{remaining} tasks remaining.</p>
      
      {/* Count and list section */}
      {/* How will you count remaining todos? */}
      {/* How will you map over the todos array? */}
    </div>
  );
}

export default App
