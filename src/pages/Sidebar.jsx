import { Link } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-inner">

        <h3 className="menu-title">Menu</h3>

        <ul>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/register">Register</Link></li>
          <li><Link to="/posts">See All Posts</Link></li>
        </ul>

      </div>
    </div>
  );
}

export default Sidebar;
