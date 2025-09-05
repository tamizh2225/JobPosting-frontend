import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./component/Navbar.jsx";
import Home from "./pages/Home.jsx";
import CreateJob from "./pages/CreateJob.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateJob />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}
