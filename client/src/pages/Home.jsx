import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/posts?search=${search}`)
      .then((res) => setPosts(res.data))
      .catch(() => setPosts([]));
  }, [search]);

  return (
    <div className="p-4">
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4 w-full"
      />
      <div className="grid gap-4">
        {posts.map((p) => (
          <div key={p._id} className="border p-4 rounded">
            <Link to={`/posts/${p._id}`}>
              <h2 className="text-xl font-bold">{p.title}</h2>
            </Link>
            {p.imageURL && <img src={p.imageURL} alt="" className="w-full h-40 object-cover my-2" />}
            <p className="text-sm">by {p.username}</p>
          </div>
        ))}
        {posts.length === 0 && <p>No posts found.</p>}
      </div>
    </div>
  );
}

export default Home;
