import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./pages/Sidebar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Posts from "./pages/Posts";
import CreatePost from "./pages/CreatePost";
import Home from "./pages/Home";

function App() {
  const [token, setToken] = useState("");  // store JWT token

  return (
    <BrowserRouter>

      {/* Sidebar on all pages */}
      <Sidebar />

      {/* Main Content Area (shifted right) */}
      <div style={{ marginLeft: "70px", padding: "20px" }}>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/login"
            element={<Login setToken={setToken} />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/posts"
            element={<Posts token={token} />}
          />

          <Route
            path="/create"
            element={<CreatePost token={token} />}
          />

        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;
