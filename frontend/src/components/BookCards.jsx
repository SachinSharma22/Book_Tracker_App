import axios from 'axios'
import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

const BookCards = ({book}) => {
    const navigate = useNavigate()
    const removeBook = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/books/${id}`)
            toast.success("Data Deleted")
            setTimeout(() => {
            window.location.reload();
        }, 1500); 
        } catch (error) {
            console.log(error)
            toast.error("Something error")
        }
    }
  return (
    <div className='border p-4 rounded shadow'>
       <div>
        <div className='flex items-center justify-between'>
            <h2 className="text-xl font-semibold">{book.title}</h2>
            <Link to={`/edit/${book._id}`} className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition'>Edit</Link>
        </div>
      <p className="text-sm">Author: {book.author}</p>
      <p className="text-sm">Genre: {book.genre}</p>
      <div className='flex items-center justify-between'>
        <p className="text-sm text-green-700 font-semibold">Status: {book.status}</p>
        <button onClick={() => removeBook(book._id)} className='bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition'>Delete</button>
      </div>
       </div>
        <ToastContainer />
    </div>
  )
}

export default BookCards
