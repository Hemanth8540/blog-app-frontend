import { useNavigate } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to Blog App</h1>

      <div className="home-cards">
        
        <div className="home-card" onClick={() => navigate("/login")}>
          <h2>Login</h2>
        </div>

        <div className="home-card" onClick={() => navigate("/register")}>
          <h2>Register</h2>
        </div>

        <div className="home-card" onClick={() => navigate("/posts")}>
          <h2>See All Posts</h2>
        </div>

      </div>
    </div>
  );
}

export default Home;
