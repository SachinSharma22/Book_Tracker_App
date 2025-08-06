import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import bookRouter from './router/bookRouter.js'
import mongoose from 'mongoose';

const app = express();
app.use(cors())
app.use(express.json())
dotenv.config() //Load variable form .env file
const PORT = process.env.PORT || 4000


app.use('/api/books',bookRouter)

 mongoose.connect(process.env.MONGODB_URI)
.then(() => {
app.listen(PORT,() => {
    console.log(("Database connected"))
    console.log(`server is running on http://localhost:${PORT}`)
})
})
.catch((err) => {
    console.log(err)
})

