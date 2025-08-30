import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("loggedInUser");

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const navStyle = { backgroundColor: "#242424", color: "#fff", padding: "1rem" };
  const containerStyle = { display: "flex", justifyContent: "space-between", alignItems: "center" };
  const linkStyle = { marginLeft: "1rem", color: "#fff", textDecoration: "none", background: "none", border: "1px solid #fff", padding: "0.3rem 0.6rem", borderRadius: "4px", cursor: "pointer" };
  const brandStyle = { fontWeight: "bold", fontSize: "1.5rem", color: "#fff", textDecoration: "none" };

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <Link to="/" style={brandStyle}>Book Finder</Link>
        <div>
          {user ? (
            <>
              <Link to="/" style={linkStyle}>Search</Link>
              <Link to="/favorites" style={linkStyle}>Favorites</Link>
              <button style={linkStyle} onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={linkStyle}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
