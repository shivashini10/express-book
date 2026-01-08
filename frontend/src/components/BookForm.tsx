import { useState } from "react";
import API from "../services/api";

function BookForm() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const addBook = async () => {
    if (!title || !author) {
      alert("All fields required");
      return;
    }

    await API.post("/", { title, author });
    window.location.reload();
  };

  return (
    <div className="card p-3 mb-4">
      <input
        className="form-control mb-2"
        placeholder="Book Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="form-control mb-2"
        placeholder="Author"
        onChange={(e) => setAuthor(e.target.value)}
      />
      <button className="btn btn-primary" onClick={addBook}>
        Add Book
      </button>
    </div>
  );
}

export default BookForm;