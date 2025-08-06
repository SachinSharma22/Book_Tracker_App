import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const EditBook = () => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    status: "",
  });
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/books/${id}`)
      .then((res) => {
        setBook(res.data);
      })
      .catch((err) => {
        console.log("Failed to load book details.");
      });
  }, [id]);
  const changeHandler = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/books/${id}`, book);
      toast.success("Data Updated successfully!");
     setTimeout(() => {
        navigate('/')
      },1500)
    } catch (error) {
      console.log(error);
      toast.error("Failed to update book details.");
    }
  };
  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 py-12">
  <form
    onSubmit={submitHandler}
    className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-xl space-y-6 border border-gray-200"
  >
    <h2 className="text-2xl font-bold text-center text-teal-700">✏️ Edit Book</h2>

    <div>
      <label className="block mb-2 font-medium text-gray-700">Book Title</label>
      <input
        className="w-full px-4 py-2 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
        type="text"
        name="title"
        placeholder="Enter book title"
        value={book.title}
        onChange={changeHandler}
      />
    </div>

    <div>
      <label className="block mb-2 font-medium text-gray-700">Author Name</label>
      <input
        className="w-full px-4 py-2 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
        type="text"
        name="author"
        placeholder="Enter author name"
        value={book.author}
        onChange={changeHandler}
      />
    </div>

    <div>
      <label className="block mb-2 font-medium text-gray-700">Genre</label>
      <input
        className="w-full px-4 py-2 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
        type="text"
        name="genre"
        placeholder="Enter genre"
        value={book.genre}
        onChange={changeHandler}
      />
    </div>

    <div>
      <label className="block mb-2 font-medium text-gray-700">Status</label>
      <select
        className="w-full px-4 py-2 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
        name="status"
        value={book.status}
        onChange={changeHandler}
      >
        <option value="">-- Select Status --</option>
        <option value="Available">Available</option>
        <option value="Issued">Issued</option>
        <option value="Pending">Pending</option>
        <option value="Reading">Reading</option>
        <option value="Complete">Complete</option>
      </select>
    </div>

    <button
      type="submit"
      className="w-full bg-teal-600 text-white font-semibold py-2 rounded-xl hover:bg-teal-700 transition"
    >
      ✅ Update Book
    </button>
  </form>

  <ToastContainer />
</div>

  );
};

export default EditBook;
