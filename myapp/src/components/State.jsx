import { TextField, Button } from '@mui/material'
import React, { useState } from 'react'

const State = () => {
    var[name,setname]=useState("Rishikesh")
    var[a,seta]=useState()
    const inputHandler = (e) => {
        console.log(e.target.value)
        setname (e.target.value)
    }
    
    const handleSubmit=() => {
        seta (name)
    }

  return (
    <div>
        <h3>Welcome to my site {a} </h3>
        <TextField variant='outlined' onChange={inputHandler}/>
        <br /><br />
        <Button variant='contained' onClick={handleSubmit}>Submit</Button>
    </div>
  )
}
export default State