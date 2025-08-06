import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import BookCards from '../components/BookCards'

const Home = () => {

    const [books, setBooks] = useState([])
    useEffect(() => {
        axios.get('http://localhost:5000/api/books')
        .then((res) => {
            setBooks(res.data)
        })
        .catch((err) => {
            console.log(err)
        })
    },[])

  return (
 <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-300 px-6 py-10">
  {/* Header Row */}
  <div className="flex items-center justify-between max-w-6xl mx-auto mb-6">
    <h1 className="text-3xl font-bold text-teal-700">📚 All Books</h1>
    <Link
      to="/addbooks"
      className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl text-lg font-medium transition duration-300 ease-in-out"
    >
      ➕ Add New Book
    </Link>
  </div>

  {/* Book Grid */}
  <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-6xl mx-auto">
    {books.map((book) => (
      <BookCards key={book._id} book={book} />
    ))}
  </div>
</div>


  )
}

export default Home
