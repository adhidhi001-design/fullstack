

import { AppBar,Button,Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>MyApp</h3> &nbsp;&nbsp;
                <Link to="/login">
                <Button variant='contained' color='success'>Login</Button>
                </Link>
                &nbsp; &nbsp;
                <Link to="/signup">
                <Button variant='contained' color='success'>
                    Signup
                </Button>
                </Link>
                &nbsp; &nbsp;
                <Link to="/state">
                <Button variant='contained' color='success'>
                    State
                </Button>
                </Link>
                &nbsp; &nbsp;
                <Link to="/place">
                <Button variant='contained' color='success'>
                  Place
                  </Button>
                  </Link>
                  &nbsp; &nbsp;
                <Link to="/api">
                <Button variant='contained' color='success'>
                  Api
                  </Button>
                  </Link>
                  &nbsp; &nbsp;
                <Link to="/count">
                <Button variant='contained' color='success'>
                  Count
                  </Button>
                  </Link>
                   &nbsp; &nbsp;
                <Link to="/userapi">
                <Button variant='contained' color='success'>
                  UserApi
                  </Button>
                  </Link>
             
            </Toolbar>
        </AppBar>
        </div>
  )
}

export default Navbar