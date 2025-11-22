import React, { useState } from 'react';
import axios from 'axios'

function Create(todos) {

  const [task,setTask]=useState('');

  const handleClick=()=>{
    axios.post('http://localhost:3001/add',{task:task})
    .then((res)=>location.reload())
    .catch((err)=>console.log(err))
  }

  
  return (
    <div>
      <input type="text" placeholder='Enter Your Task'  onChange={(e)=>setTask(e.target.value)} />
      <button type='button' onClick={handleClick}>Add</button>
    </div>
  )
}

export default Create
