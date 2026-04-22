import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import State from './components/State'
import Place from './components/Place'
import Api from './components/Api'
import Count from './components/Count'
import Userapi from './components/UserApi'

function App() {
  return (
    <>
      <h2>Welcome</h2>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/state" element={<State />} />
        <Route path="/place" element={<Place />} />
        <Route path="/api" element={<Api />} />
        <Route path="/count" element={<Count />} />
        <Route path="/userApi" element={<Userapi />} />
      </Routes>
    </>
  )
}

export default App

