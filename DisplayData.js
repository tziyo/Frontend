import React, { useState, useEffect } from 'react';
import axios from 'axios';

function DisplayBooks() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://localhost:5000/allbooks');
            // Handle both response formats
            const booksData = response.data.data || response.data || [];
            setBooks(Array.isArray(booksData) ? booksData : []);
            setError('');
        } catch (err) {
            setError(`Error loading books: ${err.message}`);
            setBooks([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h2 className="text-center mb-4">📖 All Books in Library</h2>
            
            {loading && (
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p>Loading books...</p>
                </div>
            )}
            
            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}
            
            {!loading && !error && (
                <>
                    <p>Total Books: {books.length}</p>
                    
                    {books.length === 0 ? (
                        <div className="alert alert-warning">
                            No books found. Add some books first!
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-striped">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Title</th>
                                        <th>Author</th>
                                        <th>Year</th>
                                        <th>Topic</th>
                                        <th>Format</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {books.map((book) => (
                                        <tr key={book._id}>
                                            <td>{book.booktitle}</td>
                                            <td>{book.author}</td>
                                            <td>{book.PubYear}</td>
                                            <td>{book.Topic}</td>
                                            <td>{book.formate}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    
                    <button onClick={fetchBooks} className="btn btn-outline-primary mt-3">
                        Refresh List
                    </button>
                </>
            )}
        </div>
    );
}

export default DisplayBooks;