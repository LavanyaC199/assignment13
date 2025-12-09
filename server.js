// // server.js
// // Backend Assignment 13 - Book API using Express + Mongoose

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config(); // optional, only if you use .env file

// const app = express();

// // ================== MIDDLEWARE ==================
// // To allow JSON body in requests
// app.use(express.json());

// // To allow requests from tools / other origins (like frontend later)
// app.use(cors());

// // ================== MONGODB CONNECTION ==================
// // 1. Put your own MongoDB connection string here:
// const MONGO_URI =
//   process.env.MONGO_URI ||
//   "mongodb://localhost:27017"; // <- replace this

// // 2. Connect to MongoDB (NO extra options)
// mongoose
//   .connect(MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB connected");
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err);
//   });

// // ================== SCHEMA & MODEL ==================
// // Book schema - stores book details
// const bookSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true, // title is mandatory
//     },
//     author: {
//       type: String,
//       required: true,
//     },
//     pages: {
//       type: Number,
//     },
//     publishedYear: {
//       type: Number,
//     },
//   },
//   {
//     timestamps: true, // adds createdAt, updatedAt fields
//   }
// );

// // Model - represents "books" collection in MongoDB
// const Book = mongoose.model("Book", bookSchema);

// // ================== ROUTES / ENDPOINTS ==================

// /**
//  * @route   GET /books
//  * @desc    Get all books
//  */
// app.get("/books", async (req, res) => {
//   try {
//     const books = await Book.find(); // find() -> get all documents
//     res.status(200).json(books);
//   } catch (err) {
//     console.error("Error fetching books:", err);
//     res.status(500).json({ message: "Server error while fetching books" });
//   }
// });

// /**
//  * @route   POST /books
//  * @desc    Add a new book
//  * @body    { "title": "...", "author": "...", "pages": 123, "publishedYear": 2024 }
//  */
// app.post("/books", async (req, res) => {
//   try {
//     const { title, author, pages, publishedYear } = req.body;

//     // Simple validation
//     if (!title || !author) {
//       return res
//         .status(400)
//         .json({ message: "Title and author are required fields" });
//     }

//     const newBook = new Book({
//       title,
//       author,
//       pages,
//       publishedYear,
//     });

//     const savedBook = await newBook.save(); // save() -> insert into MongoDB

//     res.status(201).json(savedBook);
//   } catch (err) {
//     console.error("Error adding book:", err);
//     res.status(500).json({ message: "Server error while adding book" });
//   }
// });

// /**
//  * @route   PUT /books/:id
//  * @desc    Update an existing book by ID
//  * @body    Any of { title, author, pages, publishedYear }
//  */
// app.put("/books/:id", async (req, res) => {
//   try {
//     const bookId = req.params.id;

//     const updatedBook = await Book.findByIdAndUpdate(
//       bookId,
//       req.body, // fields to update (title, author, etc.)
//       {
//         new: true, // return updated document
//         runValidators: true, // run schema validators
//       }
//     );

//     if (!updatedBook) {
//       return res.status(404).json({ message: "Book not found" });
//     }

//     res.status(200).json(updatedBook);
//   } catch (err) {
//     console.error("Error updating book:", err);
//     res.status(500).json({ message: "Server error while updating book" });
//   }
// });

// /**
//  * @route   DELETE /books/:id
//  * @desc    Delete a book by ID
//  */
// app.delete("/books/:id", async (req, res) => {
//   try {
//     const bookId = req.params.id;

//     const deletedBook = await Book.findByIdAndDelete(bookId);

//     if (!deletedBook) {
//       return res.status(404).json({ message: "Book not found" });
//     }

//     res
//       .status(200)
//       .json({ message: "Book deleted successfully", book: deletedBook });
//   } catch (err) {
//     console.error("Error deleting book:", err);
//     res.status(500).json({ message: "Server error while deleting book" });
//   }
// });

// // Optional: Get a single book by ID (good for testing)
// app.get("/books/:id", async (req, res) => {
//   try {
//     const bookId = req.params.id;
//     const book = await Book.findById(bookId);

//     if (!book) {
//       return res.status(404).json({ message: "Book not found" });
//     }

//     res.status(200).json(book);
//   } catch (err) {
//     console.error("Error fetching single book:", err);
//     res.status(500).json({ message: "Server error while fetching book" });
//   }
// });

// // Root route - just to check if server is running
// app.get("/", (req, res) => {
//   res.send("📚 Book API is running");
// });

// // ================== START SERVER ==================
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`✅ Server running on port ${PORT}`);
// });







// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000; // http://localhost:5000

// ---------- MIDDLEWARE ----------
app.use(cors());          // allow Postman / frontend to call API
app.use(express.json());  // parse JSON body

// ---------- MONGODB CONNECTION ----------
const MONGO_URI = "mongodb://localhost:27017"; 
// example: "mongodb+srv://username:password@cluster0.xxxx.mongodb.net/assignment13"

mongoose
  .connect(MONGO_URI) // no old options like useNewUrlParser / useUnifiedTopology
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ---------- SCHEMA & MODEL ----------
const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },   // string
    content: { type: String, required: true }, // string
  },
  { timestamps: true }
);

const Post = mongoose.model("Post", postSchema);

// ---------- ROUTES ----------

// 1) GET: /getPosts  → display all posts
app.get("/getPosts", async (req, res) => {
  try {
    const posts = await Post.find(); // find()
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// 2) POST: /addPosts  → add a post
// Body (JSON) example:
// {
//   "title": "My First Post",
//   "content": "This is the first content"
// }
app.post("/addPosts", async (req, res) => {
  try {
    const { title, content } = req.body;

    const newPost = new Post({ title, content });
    const savedPost = await newPost.save(); // save()

    res.status(201).json(savedPost);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// 3) DELETE: /delPosts/:id  → delete a post by id
// Use: DELETE http://localhost:5000/delPosts/<postId>
app.delete("/delPosts/:id", async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id); // FindByIdAndDelete()

    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json({ message: "Post deleted successfully", deletedPost });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// 4) PATCH: /post/:id  → update a particular post
// Example body:
// { "title": "Updated title", "content": "Updated content" }
app.patch("/post/:id", async (req, res) => {
  try {
    const { title, content } = req.body;

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true } // return updated document
    );

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Simple test route
app.get("/", (req, res) => {
  res.send("API is working ✅");
});

// ---------- START SERVER ----------
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
