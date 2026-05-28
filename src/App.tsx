import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import SongPage from "./pages/SongPage";
import ManifestoPage from "./pages/ManifestoPage";
import ProposalPage from "./pages/ProposalPage";
import WithPage from "./pages/WithPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import WithSongPage from "./pages/WithSongPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="song" element={<SongPage />} />
        <Route path="manifesto" element={<ManifestoPage />} />
        <Route path="proposal" element={<ProposalPage />} />
        <Route path="with" element={<WithPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="withsong" element={<WithSongPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
