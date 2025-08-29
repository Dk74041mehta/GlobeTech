import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreatePost({ token }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/posts",
        { title, content, imageURL },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Post creation failed");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">Create Post</h1>
      {error && <p className="text-red-600">{error}</p>}
      <form onSubmit={handleSubmit} className="grid gap-4">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2"
        />
        <input
          placeholder="Image URL"
          value={imageURL}
          onChange={(e) => setImageURL(e.target.value)}
          className="border p-2"
        />
        <textarea
          placeholder="Content (min 50 chars)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-2 h-40"
        />
        <button className="bg-purple-600 text-white p-2 rounded">Publish</button>
      </form>
    </div>
  );
}

export default CreatePost;
