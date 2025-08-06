import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    genre: String,
    status:{
        type: String,
        enum:["Reading","Completed","Issued","Pending","Available","reading","completed","issued","pending","available"],
        default:"Reading"
    }
})

const Book = mongoose.model("Book", bookSchema);
export default Book