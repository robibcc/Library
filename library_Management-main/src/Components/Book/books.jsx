import  { useEffect, useState } from 'react';

const Books = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/books')
      .then(res => res.json())
      .then(data => setBooks(data))
     
  }, []); 
  console.log(books)

  return (
    <div>
      <h2>Books</h2>
      {books.map(book => (
        <div key={book.id}>
          <p>{book.title}</p>
        </div>
      ))}
    </div>
  );
};

export default Books;
