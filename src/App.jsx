import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Discover from "./pages/Discover";
import BucketList from "./pages/BucketList";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "1rem", display: "flex", gap: "1rem" }}>
        <Link to="/">Dashboard</Link>
        <Link to="/discover">Discover</Link>
        <Link to="/bucket-list">Bucket List</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/bucket-list" element={<BucketList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;