import { Routes, Route } from "react-router-dom";
import Home from "./components/Home"; // Adjust import path if Home is in src/
import CardDetail from "./components/CardDetail";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<CardDetail />} />
    </Routes>
  );
}