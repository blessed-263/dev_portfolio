import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import DevResumePage from "./pages/DevResumePage";
import ExperiencePage from "./pages/ExperiencePage";
import HomePage from "./pages/HomePage";
import LanguageHubPage from "./pages/LanguageHubPage";
import ProjectPage from "./pages/ProjectPage";
import SkillTopicPage from "./pages/SkillTopicPage";
import WorksPage from "./pages/WorksPage";

/** Developer lab resume — not linked from the public portfolio. */
export const HIDDEN_RESUME_PATH = "/resume";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={HIDDEN_RESUME_PATH} element={<DevResumePage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/languages" element={<Navigate to="/about" replace />} />
        <Route path="/languages/:langId" element={<LanguageHubPage />} />
        <Route path="/topics/:topicId" element={<SkillTopicPage />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/works/:slug" element={<ProjectPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
