import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ArticlePage } from './pages/ArticlePage';
import { DossiersPage } from './pages/DossiersPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { TimelinePage } from './pages/TimelinePage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dossiers" element={<DossiersPage />} />
          <Route path="/dossier/:slug" element={<ArticlePage />} />
          <Route path="/glossaire" element={<GlossaryPage />} />
          <Route path="/chronologie" element={<TimelinePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
