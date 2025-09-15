import React from 'react';
import { useState } from 'react';
import "./NewToDo.css";
import EmojiPicker from 'emoji-picker-react';
import axios from "axios";

function NewToDo() {
    const [todoData, setTodoData] = useState(
        {
            todoItem: "Attend Seminar on AWS",
            priority : "low",
            emoji: "📚"
        }
    );

    const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);

    const Addtodo = async () => {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/todos`, todoData);

      if(response.data.message){
        alert(response.data.message);

        setTimeout(() => {window.location.href = "/"}, 2000)
      }
    };

  return (
    <div>
    <p>
      {todoData.todoItem}
      {todoData.emoji}
      {todoData.priority}
    </p>
  
  <div className='new-todo'>
      <h1>NewToDo</h1>
    <input type="text" 
    value={todoData.todoItem} 
    onChange={(e) => {setTodoData({
      ...todoData,
      todoItem: e.target.value,
    });
    }}/>

    <select value={todoData.priority} onChange={(e) => {
      setTodoData(
        {
          ...todoData,
          priority: e.target.value,
        }
      );
    }}>
      <option value="low">Low Priority</option>
      <option value="medium">Medium Priority</option>
      <option value="high">High Priority</option>
    </select>

    <span onClick={() => {setEmojiPickerOpen(!emojiPickerOpen)}} className='cursor-pointer'>Emoji : {todoData.emoji}</span>

    <EmojiPicker onEmojiClick={({emoji}) => {
      setTodoData(
        {
          ...todoData,
          emoji: emoji,
        }
      );
      setEmojiPickerOpen(false);
    }}
    open = {emojiPickerOpen}
    />
    <button onClick={Addtodo}>Add To Do</button>
    </div>
    </div>
  )
}

export default NewToDo;