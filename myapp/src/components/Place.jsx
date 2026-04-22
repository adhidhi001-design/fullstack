import { Button ,Typography} from '@mui/material'
import React, { use, useEffect, useState } from 'react'

const Place = () => {
  var[initial, setInitial]=useState()
    const input=()=>{
        setInitial("REACT")
    }
    const input1=()=>{
        setInitial("ANGULAR")
    }
    const input2=()=>{
        setInitial("NEXT")
    }
    useEffect(()=>{
        input1()
    },[])

  return (
    <div>
      <br></br>
      <h1>WELCOME TO {initial}</h1>
        <Button variant="contained" color='primary' onClick={input}>REACT</Button> &nbsp;
        <Button variant="contained" color='secondary' onClick={input1}>ANGULAR</Button> &nbsp;
        <Button variant="contained" color='success' onClick={input2}>NEXT</Button> &nbsp;
    </div>
  )
}


export default Place
