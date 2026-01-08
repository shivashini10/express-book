import { useEffect, useState } from "react";
import API from "../services/api";

interface Book {
  _id: string;
  title: string;
  author: string;
}

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    API.get("/").then(res => setBooks(res.data));
  }, []);

  const deleteBook = async (id: string) => {
    await API.delete(`/${id}`);
    setBooks(books.filter(book => book._id !== id));
  };

  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {books.map(book => (
          <tr key={book._id}>
            <td>{book.title}</td>
            <td>{book.author}</td>
            <td>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteBook(book._id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BookList;
