import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';


import AddBook from './Components/AddBook';
import DisplayBooks from './Components/DisplayData';
import BookUpdate from './Components/BookUpdate';
import DeleteBook from './Components/Delete_Book';

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <h1 className="text-center mb-4">📚 Online Library Management System</h1>
        
        {/* Navigation Menu */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">Library Home</Link>
            <div className="navbar-nav">
              <Link className="nav-link" to="/add">➕ Add Book</Link>
              <Link className="nav-link" to="/display">📖 Display Books</Link>
              <Link className="nav-link" to="/update">✏️ Update Book</Link>
              <Link className="nav-link" to="/delete">🗑️ Delete Book</Link>
            </div>
          </div>
        </nav>

        {/* Routes - USING YOUR REAL COMPONENTS */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddBook />} />
          <Route path="/display" element={<DisplayBooks />} />
          <Route path="/update" element={<BookUpdate />} />
          <Route path="/delete" element={<DeleteBook />} />
        </Routes>

        <footer className="mt-5 text-center text-muted">
          <p>CN5006 - Single Page Application using MERN | University of East London</p>
        </footer>
      </div>
    </Router>
  );
}

// Home Component
function Home() {
  return (
    <div className="text-center">
      <h2>Welcome to Online Library</h2>
      <p className="lead">Manage your book collection with CRUD operations</p>
      <div className="row mt-4">
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">➕ Add Books</h5>
              <p className="card-text">Add new books to your library</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">📖 View Books</h5>
              <p className="card-text">Browse all books in library</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">✏️ Update Books</h5>
              <p className="card-text">Edit existing book details</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">🗑️ Delete Books</h5>
              <p className="card-text">Remove books from library</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;