import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const fetchBooks = async () => {
    const res = await axios.get(`${API}/books`);
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = async () => {
    await axios.post(`${API}/books`, { title, author });
    setTitle("");
    setAuthor("");
    fetchBooks();
  };

  const deleteBook = async (id) => {
    await axios.delete(`${API}/books/${id}`);
    fetchBooks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Books App</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <button onClick={addBook}>Add</button>

      <ul>
        {books.map((b) => (
          <li key={b.id}>
            {b.title} - {b.author}
            <button onClick={() => deleteBook(b.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;