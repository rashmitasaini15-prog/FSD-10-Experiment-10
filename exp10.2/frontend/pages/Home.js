import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: "", content: "" });

  const token = localStorage.getItem("token");

  // fetch posts
  const loadPosts = async () => {
    const res = await axios.get("http://localhost:5000/api/posts");
    setPosts(res.data);
  };

  // create post
  const createPost = async () => {
    await axios.post("http://localhost:5000/api/posts", newPost, {
      headers: { Authorization: token }
    });

    loadPosts();
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div>
      <h2>All Posts</h2>

      {/* Create Post */}
      <input
        placeholder="Title"
        onChange={e => setNewPost({ ...newPost, title: e.target.value })}
      />
      <textarea
        placeholder="Content"
        onChange={e => setNewPost({ ...newPost, content: e.target.value })}
      />
      <button onClick={createPost}>Post</button>

      {/* Display Posts */}
      {posts.map(p => (
        <div key={p._id} style={{ border: "1px solid #ccc", margin: "10px" }}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>
          <small>By {p.author?.username}</small>
        </div>
      ))}
    </div>
  );
}

export default Home;