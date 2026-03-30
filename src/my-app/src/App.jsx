import { useState } from 'react'
import Nav from './navbar.jsx'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './App.css'
import Signin from './sign.jsx';
import Project from './project.jsx'
import Log from './login.jsx'
let a="durgesh"

function App() {
  return (
<BrowserRouter>
<Routes>
   <Route path="/" element={<Nav />} />
  <Route path="/signin" element={<Signin/>}/>
  <Route path="/project" element={<Project />} />
  <Route path="/login" element={< Log/>} />
</Routes>
</BrowserRouter>
  )
}

export default App
