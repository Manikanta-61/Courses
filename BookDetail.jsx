import React from 'react';

const BookDetail = ({ book }) => {
  if (!book) return <p>Book not found.</p>;

  return (
    <div style={{padding: "20px"}}>
      <h2>{book.title}</h2>
      <h4>Author: {book.author}</h4>
      <p>{book.description}</p>
      <p>Rating: {book.rating} ⭐</p>
    </div>
  );
};

export default BookDetail;
