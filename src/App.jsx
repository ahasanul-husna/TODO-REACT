import React, { useState, useEffect } from 'react'

const LOCAL_KEY = 'todo-react.tasks'

export default function App(){
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY)
      if (raw) setTasks(JSON.parse(raw))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(tasks))
    } catch {}
  }, [tasks])

  // edit task text change
  useEffect (() => {
    if (editId !== null) {
      const t = tasks.find(item => item.id === editId)
      if (t) setEditText(t.text)
    }
  }, [editId, tasks])

  function addTask(e){
    e.preventDefault()
    const value = text.trim()
    if(!value) return
    setTasks(prev => [{ id: Date.now(), text: value, done: false }, ...prev])
    setText('')
  }

  function toggle(id){
    setTasks(prev => prev.map(t => t.id===id ? {...t, done: !t.done} : t))
  }

  function remove(id){
    setTasks(prev => prev.filter(t => t.id!==id))
  }
  // Edit button press
  function startEdit(task){
    setEditId(task.id)
    setEditText(task.text)
  }
  // Save edited task
  // function saveEdit(id){
  //   const value = editText.trim()
  //   if(!value) {
  //     setEditId(null)
  //     return
  //   } 
  function saveEdit(id){
    if (!editText.trim()) {
      setEditId(null)
      return
    }
    setTasks(prev => prev.map(t => (t.id===id ? {...t, text: editText.trim()} : t))
  )
  setEditId(null)
  
}



  return (
    <div className="container">
      <h1>To Do App</h1>
      {/* Add task */}
      <form onSubmit={addTask} className="form">
        <input
          placeholder="Add a new task..."
          value={text}
          onChange={e=>setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Task list */}

      <ul className="list">
        {tasks.length===0 && <li className="empty">No tasks yet — add one!</li>}
        {tasks.map(task =>(
          <li key={task.id} className={task.done ? 'task done' : 'task'}>

            {/* text / edit input */}
            <label>
              <input type="checkbox" checked={task.done} onChange={()=>toggle(task.id)} />
              {editId === task.id ? (
                
                <input
                  className="edit-input" value={editText} onChange={(e) => setEditText(e.target.value)}
                  // onKeyDown={(e)=>{
                  //   if (e.key === 'Enter') saveEdit(task.id)
                  //   if (e.key === 'Escape') setEditId(null)
                  // }}
                autoFocus
                />
              ) : (
                <span className="text">{task.text}</span>
              )}
            </label>

            {/* actions */}
            
            <div className="actions">
              {editId === task.id ? (
                <>
                  <button className="save" onClick={() => saveEdit(task.id)} aria-label="Save">💾</button>
                  <button className="cancel" onClick={() => setEditId(null)} aria-label="Cancel">✕</button>
                </>
              ) : (
                <>
                {/* edit button */}
                <button className="edit" onClick={() => startEdit(task)} aria-label="Edit">✎</button>
                <button className="del" onClick={()=>remove(task.id)} aria-label="Delete">✕</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
      {/* clear button */}
      <div className="clear_button" style={{textAlign: 'center'}}>
        <button className="clear" onClick={() => setTasks([])}>
          Clear All
        </button>
      </div>
    </div>
  )
}