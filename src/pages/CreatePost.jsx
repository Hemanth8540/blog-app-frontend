import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreatePost({ token }) {   // token passed from App or parent
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // send POST request to Spring Boot
      const res = await axios.post(
        "http://localhost:9091/posts",
        {
          title,
          content
        },
        {
          headers: { Authorization: `Bearer ${token}` } // send JWT
        }
      );

      console.log("Post created:", res.data);
      alert("Post created successfully!");

      // redirect to posts page
      navigate("/posts");
    } catch (err) {
      console.error("Error creating post:", err.response?.data);
      alert("Failed to create post!");
    }
  };

  return (
    <div>
      <h2>Create Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        /><br />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        /><br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default CreatePost;
