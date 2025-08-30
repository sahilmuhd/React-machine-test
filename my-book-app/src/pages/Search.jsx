import { useState } from "react";
import BookCard from "../components/BookCard";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.items) {
        setResults(data.items);
      } else {
        setResults([]);
        setError("No books found.");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    justifyContent: "center",
    marginTop: "1rem",
  };

  const inputStyle = {
    padding: "0.5rem",
    width: "250px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    marginRight: "0.5rem",
  };

  const buttonStyle = {
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Search Books</h2>

      <div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter book name..."
          style={inputStyle}
        />
        <button onClick={handleSearch} style={buttonStyle}>Search</button>
      </div>

      {loading && <p>Loading books...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={containerStyle}>
        {results.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Search;
