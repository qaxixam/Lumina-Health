import { Navigate, Route, Routes } from "react-router";
import TimeProvider from "./theme/TimeProvider";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import Topics from "./pages/Topics";
import Post from "./pages/Post";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Disclaimer from "./pages/Disclaimer";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <TimeProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/post/:id" element={<Post />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          {/* Backwards-compatible aliases for links used by earlier versions. */}
          <Route path="/journal" element={<Navigate to="/blogs" replace />} />
          <Route path="/stories" element={<Navigate to="/blogs" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </TimeProvider>
  );
}
