import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch(() => setPost(null));
  }, [id]);

  if (!post) return <p className="p-4">Post not found.</p>;

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      {post.imageURL && (
        <img src={post.imageURL} alt="" className="w-full my-4 rounded" />
      )}
      <p className="text-sm text-gray-600">By {post.username}</p>
      <p className="mt-4 whitespace-pre-line">{post.content}</p>
    </div>
  );
}

export default PostDetail;
