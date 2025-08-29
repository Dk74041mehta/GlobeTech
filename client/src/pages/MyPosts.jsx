import { useEffect, useState } from "react";
import axios from "axios";

function MyPosts({ token, username }) {
  const [posts, setPosts] = useState([]);

  const fetchPosts = () => {
    axios
      .get(`http://localhost:5000/api/posts?search=${username}`)
      .then((res) => setPosts(res.data));
  };

  useEffect(() => {
    fetchPosts();
  }, [username]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPosts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl mb-4">My Posts</h1>
      {posts.map((p) => (
        <div key={p._id} className="border p-4 mb-2 rounded">
          <h2 className="text-xl font-bold">{p.title}</h2>
          <button
            onClick={() => handleDelete(p._id)}
            className="bg-red-600 text-white px-2 py-1 rounded mt-2"
          >
            Delete
          </button>
        </div>
      ))}
      {posts.length === 0 && <p>No posts yet.</p>}
    </div>
  );
}

export default MyPosts;
