import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import AddBook from './AddBook';
import Categories from './Categories';
import '../assets/BookList.css';

const BookList = () => {
  const [books] = useState([
    {
      id: uuidv4(),
      title: 'The Hunger Games',
      author: 'Suzanne Collins',
      Category: 'Action',
      percentage: '64%',
      chapter: 'Chapter 17',
    },
    {
      id: uuidv4(),
      title: 'Dune',
      author: 'Frank Herbert',
      Category: 'Science Fiction',
      percentage: '8%',
      chapter: 'Chapter 13 :"A Lesson Learned"',
    },
    {
      id: uuidv4(),
      title: 'Capital In The Twenty-First Century',
      author: 'Suzanne Collins',
      Category: 'Economy',
      percentage: '0%',
      chapter: 'Introduction',
    },
  ]);

  return (
    <div className="books-page">
      <ul className="books-list">
        {books.map((book) => (
          <li key={book.id} className="book-card">
            <div className="book_list">

        
              <div className="list_cat section info">
                <div className="book_item">
                  <p>{book.Category}</p>
                  <p>{book.title}</p>
                  <p>{book.author}</p>
                </div>

                <div className="book_item actions">
                  <span>Comment</span>
                  <span>Remove</span>
                  <span>Edit</span>
                </div>
              </div>

              
              <div className="list_cat section progress">
               <CircularProgressbar 
             value={parseInt(book.percentage)} 
            text={book.percentage}
             />
                <p>
                  {book.percentage}
                  <br />
                  completed
                </p>
              </div>

              
              <div className="list_cat section chapter">
                <p>Current Chapter</p>
                <p>{book.chapter}</p>
                <button type="submit">Update Progress</button>
              </div>

            </div>
          </li>
        ))}
      </ul>

      <AddBook />
    </div>
  );
};

export default BookList;