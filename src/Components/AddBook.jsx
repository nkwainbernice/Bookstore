import React from 'react';
import '../assets/AddBook.css';

const AddBook = () => {
  return (
    <div className="add-book-container">
      <h2 className="add-book-title">ADD NEW BOOK</h2>

      <form className="add-book-form">
        <input 
          type="text" 
          placeholder="Book title" 
          className="input-field"
        />

        <input 
          type="text" 
          placeholder="Author" 
          className="input-field"
        />

        <button className="add-btn">ADD BOOK</button>
      </form>
    </div>
  );
};

export default AddBook;