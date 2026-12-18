import { Router } from 'express';
import books from "./booksdb.js";
import { users } from "./auth_users.js";
import bcrypt from 'bcrypt';

const public_users = Router();


public_users.post("/register", async (req,res) => {
  try {
    const { username, email, password } = req.body;
    // Validate that required fields are present
    if (!username || !email || !password) {
      return res.status(400).json({message: "All fields are required."});
    }
    // Hash the password
    const saltSprinkle = 11;
    const sprinkledPassword = await bcrypt.hash(password, saltSprinkle);
    // Save the new user
    if (username.length > 0 && email && password) {
      const existingUser = users.find( user => user.username === username);
      if (existingUser) {
        return res.status(409).json({message: "User already exists"})
      } else {
        await users.push({username, email, sprinkledPassword});
        // Send a success response
        return res.status(201).json({message: "User created"})
      }
    }
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({message: "Internal server error"});
  }
});
  

// Get the book list available in the shop
public_users.get('/',  function (req, res) {
  const bookListPromise =  new Promise((resolve, reject) => {
    if (!books) {
      reject("No books found")
    } else {
      resolve(JSON.stringify(books))
    }
  })
  bookListPromise
  .then((data) => {
    return res.status(200).json({data})
  })
  .catch((error) => {
    return res.status(500).json({message: error})
  });
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',  function (req, res) {
  const ISBN = req.params.isbn;
  
  const isbnPromise = new Promise((resolve, reject) => {
    if (!ISBN) {
      reject("No book found by that ISBN")
    } else {
      resolve(JSON.stringify(books[ISBN]))
    }
  });
  isbnPromise
  .then((data) => {
    return res.status(200).json({data})
  })
  .catch((error) => {
    return res.status(500).json({message: error})
  })
  
 });
  
// Get book details based on author
public_users.get('/author/:author',  function (req, res) {
  const author = req.params.author;
  const filteredBooks = Object.values(books).filter(book => book.author === author);
  
  const authorPromise = new Promise((resolve, reject) => {
    if (!filteredBooks) {
      reject("No Books found by that author")
    } else {
      resolve(JSON.stringify(filteredBooks))
    }
  });
  authorPromise
  .then((data) => {
    return res.status(200).json({data})
  })
  .catch((error) => {
    return res.status(500).json({message: error})
  })
});

// Get all books based on title
public_users.get('/title/:title',  function (req, res) {
  const title = req.params.title;
  const filteredBooks = Object.values(books).filter(book => book.title === title);
  
  const titlePromise = new Promise((resolve, reject) => {
    if (!filteredBooks) {
      reject("No books found by that title")
    } else {
      resolve(JSON.stringify(filteredBooks))
    }
  });
  titlePromise
  .then((data) => {
    return res.status(200).json({data})
  })
  .catch((error) => {
    return res.status(500).json({message: error})
  })
});

//  Get book review
public_users.get('/review/:isbn', async function (req, res) {
  const ISBN = req.params.isbn;
  
  const reviewISBNPromise = new Promise((resolve, reject) => {
    if (!ISBN) {
      reject("No book found by that ISBN")
    } else {
      resolve(JSON.stringify(books[ISBN].reviews))
    }
  });
  reviewISBNPromise
    .then((data) => {
    return res.status(200).json({data})
    })
    .catch((error) => {
    return res.status(500).json({message: error})
    })
});

export const general = public_users;
