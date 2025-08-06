import Book from "../module/bookModule.js";

// add new books
export const createBook = async (req, res) => {
  try {
    const newBook = new Book(req.body);
    await newBook.save();
    res.status(201).json(newBook);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

// Get all books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

// get book by id
export const getBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

//Edit one book by id
export const editBooks = async (req, res) => {
  try {
    const id = req.params.id;
    const editedBooks = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(editedBooks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

//Delete that book by id

export const deleteBook = async (req, res) => {
  try {
    const id = req.params.id;
    await Book.findByIdAndDelete(id);
    res.status(200).json({ message: "Book Deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};
