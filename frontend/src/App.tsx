import { Routes, Route } from "react-router-dom";

import MainLayout from "./layout/MainLayout";

import Dashboard from "./pages/Dashboard";
import Skills from "./pages/Skills";
import Jobs from "./pages/Jobs";
import Companies from "./pages/Companies";
import Recommendations from "./pages/Recommendations";
import LearningPath from "./pages/LearningPath";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/learning-path" element={<LearningPath />} />
      </Route>
    </Routes>
  );
}