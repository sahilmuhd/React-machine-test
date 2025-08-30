import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Search from "./pages/Search";
import Favorites from "./pages/Favorites";

function App() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([{ username: "admin", password: "1234" }]); // default user

  // handle login
  const handleLogin = (username, password) => {
    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (found) {
      setUser({ username });
      return true;  
    }
    return false;
  };

  // handle register
  const handleRegister = (username, password) => {
    if (users.some((u) => u.username === username)) {
      return false; // already exists
    }
    setUsers([...users, { username, password }]);
    return true;
  };

  const handleLogout = () => setUser(null);

  // simple protected route
  const PrivateRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav style={{ background: "blue", padding: "10px", color: "white" }}>
          <Link to="/" style={{ marginRight: "10px", color: "white" }}>
            Book Search
          </Link>
          <Link to="/favorites" style={{ marginRight: "10px", color: "white" }}>
            Favorites
          </Link>

          {user ? (
            <>
              <span style={{ marginRight: "10px" }}>Welcome, {user.username}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ marginRight: "10px", color: "white" }}>
                Login
              </Link>
              <Link to="/register" style={{ color: "white" }}>Register</Link>
            </>
          )}
        </nav>

        {/* Pages */}
        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Search />} />
            <Route
              path="/favorites"
              element={
                <PrivateRoute>
                  <Favorites />
                </PrivateRoute>
              }
            />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route
              path="/register"
              element={<Register onRegister={handleRegister} />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
