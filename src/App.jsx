import React from 'react'
import './App.css'
import Home from './Componenets/Home'
import Header from './Componenets/Header'
import BookMark from './Componenets/BookMark'
import Post from './Componenets/Post'
import Footer from './Componenets/Footer';
import { Routes, Route } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom'
import Innerhead from './Componenets/Innerhead'
const App = () => {
  return (
    <BrowserRouter className=''>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/bookmark' element={<BookMark/>}/>
        <Route path='/post' element={<Post/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App