import React, { useState } from 'react';
import axios from 'axios';

function AddBook() {
  const [book, setBook] = useState({
    booktitle: '',
    PubYear: '',
    author: '',
    Topic: '',
    formate: 'Electronic'
  });
  
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook({
      ...book,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/addbooks', book);
      setMessage(`Book added successfully: ${response.data.data.booktitle}`);
      setError('');
      
      // Reset form
      setBook({
        booktitle: '',
        PubYear: '',
        author: '',
        Topic: '',
        formate: 'Electronic'
      });
    } catch (err) {
      setError(`Error: ${err.response?.data?.error || err.message}`);
      setMessage('');
    }
  };

  return (
    <div className="container">
      <h2 className="text-center">Add New Book</h2>
      
      {message && (
        <div className="alert alert-success" role="alert">
          {message}
        </div>
      )}
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Book Title</label>
          <input
            type="text"
            className="form-control"
            name="booktitle"
            value={book.booktitle}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Publication Year</label>
          <input
            type="text"
            className="form-control"
            name="PubYear"
            value={book.PubYear}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Author</label>
          <input
            type="text"
            className="form-control"
            name="author"
            value={book.author}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Topic</label>
          <input
            type="text"
            className="form-control"
            name="Topic"
            value={book.Topic}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Format</label>
          <select
            className="form-control"
            name="formate"
            value={book.formate}
            onChange={handleChange}
          >
            <option value="Electronic">Electronic</option>
            <option value="Hard Copy">Hard Copy</option>
            <option value="Paperback">Paperback</option>
            <option value="Hardcover">Hardcover</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;