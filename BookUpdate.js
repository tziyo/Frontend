import React, { useState, useEffect } from 'react';
import axios from 'axios';

function BookUpdate() {
    const [books, setBooks] = useState([]);
    const [selectedBook, setSelectedBook] = useState(null);
    const [formData, setFormData] = useState({
        booktitle: '',
        PubYear: '',
        author: '',
        Topic: '',
        formate: 'Electronic'
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await axios.get('http://localhost:5000/allbooks');
            // Handle both response formats
            const booksData = response.data.data || response.data || [];
            setBooks(Array.isArray(booksData) ? booksData : []);
        } catch (error) {
            setError('Failed to load books');
            setBooks([]);
        }
    };

    const handleBookSelect = (e) => {
        const bookId = e.target.value;
        if (!bookId) {
            setSelectedBook(null);
            return;
        }
        
        const book = books.find(b => b._id === bookId);
        if (book) {
            setSelectedBook(book);
            setFormData({
                booktitle: book.booktitle || '',
                PubYear: book.PubYear || '',
                author: book.author || '',
                Topic: book.Topic || '',
                formate: book.formate || 'Electronic'
            });
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedBook) {
            setError('Please select a book to update');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(
                `http://localhost:5000/updatebook/${selectedBook._id}`,
                formData
            );
            setMessage(`✅ ${response.data.message || 'Book updated successfully'}`);
            setError('');
            
            // Refresh book list
            fetchBooks();
        } catch (error) {
            setError(`❌ Update failed: ${error.response?.data?.error || error.message}`);
            setMessage('');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h2 className="text-center mb-4">✏️ Update Book Details</h2>
            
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

            <div className="mb-4">
                <h4>Select a Book</h4>
                <select 
                    className="form-control"
                    onChange={handleBookSelect}
                >
                    <option value="">Choose a book to update...</option>
                    {Array.isArray(books) && books.map(book => (
                        <option key={book._id} value={book._id}>
                            {book.booktitle} by {book.author}
                        </option>
                    ))}
                </select>
            </div>

            {selectedBook && (
                <>
                    <div className="alert alert-info">
                        Editing: <strong>{selectedBook.booktitle}</strong> 
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Book Title</label>
                            <input
                                type="text"
                                className="form-control"
                                name="booktitle"
                                value={formData.booktitle}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="row">
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <label className="form-label">Publication Year</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="PubYear"
                                        value={formData.PubYear}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <label className="form-label">Format</label>
                                    <select
                                        className="form-control"
                                        name="formate"
                                        value={formData.formate}
                                        onChange={handleChange}
                                    >
                                        <option value="Electronic">Electronic</option>
                                        <option value="Hard Copy">Hard Copy</option>
                                        <option value="Paperback">Paperback</option>
                                        <option value="Hardcover">Hardcover</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Author</label>
                            <input
                                type="text"
                                className="form-control"
                                name="author"
                                value={formData.author}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Topic/Category</label>
                            <input
                                type="text"
                                className="form-control"
                                name="Topic"
                                value={formData.Topic}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="btn btn-warning w-100"
                            disabled={loading}
                        >
                            {loading ? 'Updating...' : 'Update Book'}
                        </button>
                    </form>
                </>
            )}
        </div>
    );
}

export default BookUpdate;