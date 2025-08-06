import axios from "axios";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const navigate = useNavigate();
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    status: "",
  });
  const changeHandler = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/books", book);
      console.log(res);
      toast.success("Data post success!");
      setBook({ title: "", author: "", genre: "", status: "" });
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      console.log(error);
      toast.error(error);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center px-4">
      <form
        onSubmit={submitHandler}
        className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-teal-700">
          📚 Add New Book
        </h2>

        {/* Title */}
        <div>
          <label className="block text-gray-700 text-lg mb-2" htmlFor="title">
            Book Title
          </label>
          <input
            className="w-full px-4 py-3 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-800 text-base"
            type="text"
            name="title"
            placeholder="Enter book title"
            value={book.title}
            onChange={changeHandler}
          />
        </div>

        {/* Author */}
        <div>
          <label className="block text-gray-700 text-lg mb-2" htmlFor="author">
            Author Name
          </label>
          <input
            className="w-full px-4 py-3 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800 text-base"
            type="text"
            name="author"
            placeholder="Enter author name"
            value={book.author}
            onChange={changeHandler}
          />
        </div>

        {/* Genre */}
        <div>
          <label className="block text-gray-700 text-lg mb-2" htmlFor="genre">
            Genre
          </label>
          <input
            className="w-full px-4 py-3 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-800 text-base"
            type="text"
            name="genre"
            placeholder="Enter genre"
            value={book.genre}
            onChange={changeHandler}
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-gray-700 text-lg mb-2" htmlFor="status">
            Status
          </label>
          <select
            name="status"
            value={book.status}
            onChange={changeHandler}
            className="w-full px-4 py-3 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800 text-base"
          >
            <option value="">Select Status</option>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
            <option value="issued">issued</option>
            <option value="pending">pending</option>
            <option value="Pending">Pending</option>
            <option value="Reading">Reading</option>
            <option value="Complete">Complete</option>
            <option value="reading">reading</option>
            <option value="complete">complete</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-teal-600 hover:bg-teal-700 text-white text-lg font-semibold py-3 rounded-xl transition duration-300 ease-in-out"
        >
          Add Book
        </button>
      </form>
      <ToastContainer />
    </div>
  );
};

export default AddBook;
