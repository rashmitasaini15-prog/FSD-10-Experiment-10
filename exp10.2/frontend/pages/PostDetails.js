import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function PostDetails() {
  const { id } = useParams();

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const token = localStorage.getItem("token");

  const loadComments = async () => {
    const res = await axios.get(`http://localhost:5000/api/comments/${id}`);
    setComments(res.data);
  };

  const addComment = async () => {
    await axios.post("http://localhost:5000/api/comments", {
      text,
      postId: id
    }, {
      headers: { Authorization: token }
    });

    setText("");
    loadComments();
  };

  useEffect(() => {
    loadComments();
  }, []);

  return (
    <div>
      <h2>Comments</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write comment..."
      />
      <button onClick={addComment}>Add</button>

      {comments.map(c => (
        <div key={c._id}>
          <p>{c.text}</p>
          <small>{c.user?.username}</small>
        </div>
      ))}
    </div>
  );
}

export default PostDetails;