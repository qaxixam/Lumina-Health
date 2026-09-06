import "./App.css";
import { Navigate, Route, Routes } from "react-router";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import Post from "./pages/Post";
import About from "./pages/About";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/post/:id" element={<Post />} />
        <Route path="/about" element={<About />} />
        {/* Backwards-compatible aliases for links used by earlier versions. */}
        <Route path="/journal" element={<Navigate to="/blogs" replace />} />
        <Route path="/stories" element={<Navigate to="/blogs" replace />} />
        <Route path="/contact" element={<Navigate to="/about" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
