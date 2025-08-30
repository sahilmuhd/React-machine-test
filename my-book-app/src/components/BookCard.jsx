function BookCard({ book }) {
  const { title, authors, imageLinks } = book.volumeInfo;

  const addToFavorites = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favorites.find((b) => b.id === book.id)) {
      favorites.push(book);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      alert("Book added to favorites!");
    } else {
      alert("This book is already in favorites.");
    }
  };

  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "1rem",
    margin: "1rem",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  };

  const imageStyle = { width: "100%", height: "250px", objectFit: "cover", borderRadius: "4px" };
  const titleStyle = { fontWeight: "bold", margin: "0.5rem 0" };
  const authorStyle = { color: "#555", fontSize: "0.9rem", marginBottom: "0.5rem" };
  const buttonStyle = { backgroundColor: "#28a745", color: "#fff", border: "none", padding: "0.5rem 1rem", borderRadius: "4px", cursor: "pointer" };

  return (
    <div style={cardStyle}>
      <img src={imageLinks?.thumbnail || "https://via.placeholder.com/150"} alt={title} style={imageStyle} />
      <h3 style={titleStyle}>{title}</h3>
      <p style={authorStyle}>{authors?.join(", ") || "Unknown Author"}</p>
      <button style={buttonStyle} onClick={addToFavorites}>Add to Favorites</button>
    </div>
  );
}

export default BookCard;
