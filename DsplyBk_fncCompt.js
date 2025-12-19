import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ShowBooks() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await axios.get('http://localhost:5000/allbooks');
            // Handle different response formats
            let booksData = [];
            
            if (response.data && response.data.data) {
                booksData = response.data.data;
            } else if (Array.isArray(response.data)) {
                booksData = response.data;
            }
            
            setBooks(booksData);
            setError('');
        } catch (err) {
            setError('Failed to load books');
            setBooks([]);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h3>Books List</h3>
            {books.length === 0 ? (
                <p>No books available</p>
            ) : (
                <ul>
                    {books.map(book => (
                        <li key={book._id}>
                            <strong>{book.booktitle}</strong> - {book.author}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ShowBooks;