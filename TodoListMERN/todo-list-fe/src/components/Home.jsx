import { useState,useEffect } from 'react';
import axios from 'axios'

import Create from './Create'

function Home() {

  const [todos,setTodos]=useState([])


  const handleDelete=(id)=>{
     axios.delete('http://localhost:3001/delete'+id)
    .then((res)=>location.reload())
    .catch((err)=>console.log(err))

  }

  useEffect(()=>{
    axios.get('http://localhost:3001/get')
    .then((res)=>setTodos(res.data))
    .catch((err)=>console.log(err))
  },[])

  return (
    <div className='todoContainer'>
      <h2>Todo List</h2>
      <Create   value={todos} />
      
      {
      todos.length===0 ? <div> <h2>No Data Found</h2></div>:
      todos.map((todo)=><>
        <div className='todoCard'>
            {todo.task}  <button onClick={()=>handleDelete(todo._id)}>Delete</button>
        </div>
        
      </>)}
    </div>
  )
}

export default Home
