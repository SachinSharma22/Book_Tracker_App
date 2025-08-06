import express from 'express'
import { createBook, deleteBook, editBooks, getBookById, getBooks } from '../controller/booksController.js'

const router  = express.Router()

router.post('/',createBook)
router.get('/',getBooks);
router.get('/:id',getBookById)
router.put('/:id',editBooks);
router.delete('/:id',deleteBook);

export default router;
