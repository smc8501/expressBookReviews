# ExpressBook Reviews

A learning project that exposes a book catalogue and review API using Node.js and Express. It includes public routes for browsing books and registering users, plus customer routes for logging in and managing reviews. The sample catalogue and user/review data are kept in memory.

## Features

- Browse the available books and look up books by ISBN, author, or title.
- View reviews for a book.
- Register a username and password and log in.
- Add a review to a book and delete the logged-in user's review.
- Use Express routers and middleware to separate public routes from customer routes, with session and JWT-based authentication logic.

## API routes

The server listens on port `5000`.

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | List the books in the catalogue. |
| `GET` | `/isbn/:isbn` | Get a book by ISBN. |
| `GET` | `/author/:author` | Find books by author. |
| `GET` | `/title/:title` | Find books by title. |
| `GET` | `/review/:isbn` | Get reviews for a book. |
| `POST` | `/register` | Register a user with a JSON `username` and `password`. |
| `POST` | `/customer/login` | Log in with a JSON `username` and `password`. |
| `PUT` | `/customer/auth/review/:isbn` | Add a review; send the review text in the JSON `reviews` field. Requires login. |
| `DELETE` | `/customer/auth/review/:isbn` | Delete the logged-in user's review. Requires login. |

Example registration request body:

```json
{
  "username": "reader1",
  "password": "example-password"
}
```

## Getting started

The application files are in `final_project/`.

```bash
cd final_project
npm install
npm start
```

The `start` script launches `index.js` with Nodemon. The project currently has no configured test suite (`npm test` is a placeholder).

## Skills practised

- Building HTTP APIs with Node.js and Express, including route handlers and modular routers.
- Designing REST-style endpoints and working with URL parameters, JSON request bodies, status codes, and JSON responses.
- Implementing asynchronous flows with Promises and `async`/`await`.
- Adding registration and login flows, session middleware, and JWT creation/verification.
- Validating and filtering data in JavaScript arrays and objects.
- Organizing a small application across modules and managing dependencies with npm.

## Project notes

This is a practice project rather than a production-ready service. Books, users, and reviews are stored in memory, so changes are lost when the server restarts. The code also mixes CommonJS (`require`/`module.exports`) and ES module (`import`/`export`) syntax; align the module format before running it in a Node.js environment that does not support this mixture as configured. Authentication secrets and password handling are demonstration-level and should be replaced with secure practices before any real deployment.
