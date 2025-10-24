// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import { books as bookData } from './Data';
import BookCard from './components/BookCard';
import BookDetail from './components/BookDetail';

// Home Page – List of Books
const Home = ({ books }) => {
  return (
    <div style={{padding: "20px"}}>
      <h1>Book Explorer</h1>
      <div style={{display: "flex", flexWrap: "wrap"}}>
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

// Book Detail Page – Using useParams to get ID
const BookDetailPage = ({ books }) => {
  const { id } = useParams();
  const book = books.find(b => b.id === parseInt(id));
  return <BookDetail book={book} />;
};

function Exp9() {
  const [books, setBooks] = useState([]);

  // Optional: simulate API fetch
  useEffect(() => {
    setTimeout(() => {
      setBooks(bookData);
    }, 500); // simulate network delay
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home books={books} />} />
        <Route path="/book/:id" element={<BookDetailPage books={books} />} />
      </Routes>
    </Router>
  );
}

export default Exp9;
