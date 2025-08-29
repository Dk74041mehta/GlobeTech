import { Routes, Route, Navigate, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import PostDetail from "./pages/PostDetail";
import MyPosts from "./pages/MyPosts";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [username, setUsername] = useState(localStorage.getItem("username"));

  const handleLogin = (tk, un) => {
    localStorage.setItem("token", tk);
    localStorage.setItem("username", un);
    setToken(tk);
    setUsername(un);
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setUsername(null);
  };

  return (
    <>
      {/* ✅ Navbar */}
      <nav className="p-4 flex justify-between bg-blue-600 text-white">
        <Link to="/" className="font-bold text-lg">
          Blog
        </Link>

        {token ? (
          <div className="flex items-center">
            <span className="mr-2">{username}</span>
            <button
              className="ml-2 bg-red-500 px-2 py-1 rounded"
              onClick={handleLogout}
            >
              Logout
            </button>
            <Link
              to="/myposts"
              className="ml-4 bg-green-500 px-2 py-1 rounded"
            >
              My Posts
            </Link>
          </div>
        ) : (
          <div>
            <Link to="/login" className="mr-2">
              Login
            </Link>
            <Link to="/register">Register</Link>
          </div>
        )}
      </nav>

      {/* ✅ Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/create"
          element={
            token ? <CreatePost token={token} /> : <Navigate to="/login" />
          }
        />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route
          path="/myposts"
          element={
            token ? (
              <MyPosts token={token} username={username} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;