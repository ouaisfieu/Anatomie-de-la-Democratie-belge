import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ArticlePage } from './pages/ArticlePage';
import { DossiersPage } from './pages/DossiersPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { TimelinePage } from './pages/TimelinePage';

function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dossiers" element={<DossiersPage />} />
          <Route path="/dossier/:slug" element={<ArticlePage />} />
          <Route path="/glossaire" element={<GlossaryPage />} />
          <Route path="/chronologie" element={<TimelinePage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
