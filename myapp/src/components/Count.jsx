import React from 'react'
import { useState } from 'react'
import { Button } from '@mui/material'

const Count = () => {
var[count,setCount]=useState(0)
const add=()=>{
setCount(count+1)
}
const sub=()=>{
setCount(count-1)
}

  return (
    <div>
      <br></br>
    <h1>COUNTER</h1>
    <Button variant='contained' onClick={add}>+</Button> &nbsp;
     {count} &nbsp;
    <Button variant='contained' onClick={sub}>-</Button>
    </div>
  )
}

export default Count