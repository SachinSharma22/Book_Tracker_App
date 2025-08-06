import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'

// import BookLists from './components/BookLists'
import AddBook from './components/AddBook'
import EditBook from './components/EditBook'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/edit/:id' element={<EditBook />} />
        <Route path='/addbooks' element={<AddBook />} />
      </Routes>
    </div>
  )
}

export default App
