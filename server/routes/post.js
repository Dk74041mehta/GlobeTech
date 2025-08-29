import express from "express";
import Post from "../models/Post.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content, imageURL } = req.body;
    const post = new Post({
      title,
      content,
      imageURL,
      username: req.user.username,
      user: req.user.id,
    });
    await post.save();
    res.json(post);
  } catch {
    res.status(400).json({ message: "Error creating post" });
  }
});

router.get("/", async (req, res) => {
  const { search, page = 1, limit = 5 } = req.query;
  const query = search ? { title: { $regex: search, $options: "i" } } : {};
  const posts = await Post.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));
  res.json(posts);
});

router.get("/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json(post);
});

router.put("/:id", authMiddleware, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (post.user.toString() !== req.user.id)
    return res.status(403).json({ message: "Not authorized" });

  post.title = req.body.title || post.title;
  post.content = req.body.content || post.content;
  post.imageURL = req.body.imageURL || post.imageURL;
  await post.save();
  res.json(post);
});

router.delete("/:id", authMiddleware, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (post.user.toString() !== req.user.id)
    return res.status(403).json({ message: "Not authorized" });

  await post.deleteOne();
  res.json({ message: "Post deleted" });
});

export default router;
