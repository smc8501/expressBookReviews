import  Router  from 'express';
import books from "./booksdb.js";
import  {users} from "./auth_users.js";
import bcrypt from 'bcrypt';

const public_users = Router();

const doesExist = (username) => {
  let userWiththeSameName = users.filter((user) => {
    return user.username === username;
  });
  if (userWiththeSameName.length > 0) {
    return true;
  } else {
    return false;
  }
}
  



const saveUser = (newUser) => {
  if (newUser) {
    users.push(newUser)
    return true
  } else {
    return false
  }
};
  


public_users.post("/register", async (req,res) => {
  const {username, password} = req.body

  // Check if both the username and password are provided
  if (username && password) {
    // Check if the user does not already exist
    if (!doesExist(username)) {
      bcrypt.genSalt(11, (err, sprinkle) => {
        if (err) {
          return err;
        }
        bcrypt.hash(password, sprinkle, (err, sprinkledPassword) => {
          if (err) {
            return err;
          }
          console.log('Hashed password:', sprinkledPassword);
          saveUser({username, sprinkledPassword});
        });
      });
      return res.status(201).json({message: "User successfully registered. Now you can login"});
    } else {
      return res.status(409).json({message: "User already exists!"});
    }
  }
  return res.status(400).json({message: "Unable to register user."});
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

export default public_users;
