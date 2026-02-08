

import "../styles/posts.css";
import { useEffect, useState } from "react";
import axios from "axios";
function Posts() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = () => {
    axios.get("http://localhost:9091/posts")
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="posts-container">
      <h1 className="posts-title">Posts</h1>
      <button onClick={fetchPosts}>Refresh</button>

      {posts.map((post, index) => (
        <div key={index} className="post-card">
          {Object.entries(post).map(([key, value]) => (
            <p key={key}><strong>{key}:</strong> {JSON.stringify(value)}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Posts;


// function Posts() {
//   const [posts, setPosts] = useState([]);

//   const fetchPosts = () => {
//     axios.get("http://localhost:9091/posts")
//       .then(res => setPosts(res.data))
//       .catch(err => console.error(err));
//   };

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   return (
//     <div className="posts-container">
//       <h1 className="posts-title">Posts</h1>

//       <button onClick={fetchPosts}>Refresh</button>

//       {posts.map(post => (
//         <div key={post.id} className="post-card">
//           <h2>{post.title}</h2>
//           <p>{post.content}</p>
//           <small>Likes: {post.likeCount}</small>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Posts;

// function Posts() {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:9091/posts")
//       .then(res => setPosts(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <div className="posts-container">

//       <h1 className="posts-title">Posts</h1>

//       {posts.map(post => (
//         <div key={post.id} className="post-card">
//           <h2>{post.title}</h2>
//           <p>{post.content}</p>
//         </div>
//       ))}

//     </div>
//   );
// }




// import { useEffect, useState } from "react";
// import axios from "axios";

// function Posts({ token }) {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:9091/posts", {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then(res => setPosts(res.data))
//       .catch(err => console.error(err));
//   }, [token]);

//   return (
//     <div>
//       <h1>Posts</h1>
//       {posts.map(post => (
//         <div key={post.id}>
//           <h2>{post.title}</h2>
//           <p>{post.content}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Posts;
