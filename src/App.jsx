import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { RatesProvider } from './context/RatesContext';
import { TrayProvider } from './context/TrayContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CollectionsPage from './pages/CollectionsPage';
import PieceDetailPage from './pages/PieceDetailPage';
import BridalPage from './pages/BridalPage';
import HeritagePage from './pages/HeritagePage';
import VisitPage from './pages/VisitPage';

export default function App() {
  return (
    <BrowserRouter>
      <RatesProvider>
        <TrayProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/piece/:slug" element={<PieceDetailPage />} />
              <Route path="/bridal" element={<BridalPage />} />
              <Route path="/heritage" element={<HeritagePage />} />
              <Route path="/visit" element={<VisitPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </TrayProvider>
      </RatesProvider>
    </BrowserRouter>
  );
}
