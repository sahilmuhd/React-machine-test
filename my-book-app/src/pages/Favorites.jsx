import { useState, useEffect } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter(book => book.id !== id);
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorites(updated);
  };

  const cardStyle = { border: "1px solid #ccc", borderRadius: "8px", padding: "1rem", width: "200px", textAlign: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" };
  const imageStyle = { width: "100%", height: "250px", objectFit: "cover", borderRadius: "4px" };
  const titleStyle = { fontWeight: "bold", margin: "0.5rem 0" };
  const authorStyle = { color: "#555", fontSize: "0.9rem", marginBottom: "0.5rem" };
  const buttonStyle = { backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "0.5rem 1rem", borderRadius: "4px", cursor: "pointer" };
  const containerStyle = { display: "flex", flexWrap: "wrap", gap: "1rem", padding: "1rem" };

  return (
    <div>
      <h2 style={{ margin: "1rem 0" }}>Favorites</h2>
      {favorites.length === 0 ? (
        <p>You have no favorite books yet.</p>
      ) : (
        <div style={containerStyle}>
          {favorites.map(book => (
            <div key={book.id} style={cardStyle}>
              <img src={book.volumeInfo.imageLinks?.thumbnail || "https://via.placeholder.com/150"} alt={book.volumeInfo.title} style={imageStyle} />
              <h3 style={titleStyle}>{book.volumeInfo.title}</h3>
              <p style={authorStyle}>{book.volumeInfo.authors?.join(", ") || "Unknown Author"}</p>
              <button style={buttonStyle} onClick={() => removeFavorite(book.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
