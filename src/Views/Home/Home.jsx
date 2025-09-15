import { useState, useEffect } from 'react';
import "./Home.css";
import axios from 'axios';
import { Link } from 'react-router';

function Home() {
  const [todos, setTodos] = useState([]);

  const loadTodos = async () => {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/todos`);
    setTodos(response.data.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const deleteTodos = async(id) => {
    const response = await axios.delete(`${import.meta.env.VITE_API_URL}/todos/${id}`);
    if(response) {
    alert(response.data.message);
    loadTodos();
  }
};

  return (
    <div>
      <h1>React To-Do</h1>
      {todos.map((todoObj) => {const {id, todoItem, emoji, priority, isDone, createdAt} = todoObj;
        return (
            <div key={id} className='todo-card'>
            <span className='todo-priority'>{priority}</span>
            <div className='todo-icon'>{emoji}</div>
            <div className= {`${isDone? "todo-done" : ""}`}>
            <h2>{todoItem}</h2>
            </div>
            <p className='todo-created-at'>{createdAt}</p>

            <button onClick={() => {deleteTodos(id);}}>Delete Now</button> 
        </div>
        )
      })}
      <Link to="/new" className='fab'>To Do App</Link>
    </div>
  )
}

export default Home;