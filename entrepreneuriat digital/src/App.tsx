import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import WebTV from './pages/WebTV';
import Projets from './pages/Projets';
import Financement from './pages/Financement';
import DeposerProjet from './pages/DeposerProjet';
import Formations from './pages/Formations';
import Communaute from './pages/Communaute';
import Blog from './pages/Blog';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Connexion from './pages/Connexion';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          {/* Publiques */}
          <Route path="/" element={<Home />} />
          <Route path="/webtv" element={<WebTV />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/connexion" element={<Connexion />} />

          {/* Connecté obligatoire */}
          <Route path="/projets" element={
            <ProtectedRoute message="Connectez-vous pour consulter les projets.">
              <Projets />
            </ProtectedRoute>
          } />
          <Route path="/financement" element={
            <ProtectedRoute message="Connectez-vous pour accéder aux financements.">
              <Financement />
            </ProtectedRoute>
          } />
          <Route path="/formations" element={
            <ProtectedRoute message="Connectez-vous pour accéder aux formations.">
              <Formations />
            </ProtectedRoute>
          } />
          <Route path="/communaute" element={
            <ProtectedRoute message="Connectez-vous pour rejoindre la communauté.">
              <Communaute />
            </ProtectedRoute>
          } />
          <Route path="/deposer" element={
            <ProtectedRoute message="Connectez-vous pour déposer un projet.">
              <DeposerProjet />
            </ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute message="Connectez-vous pour accéder à votre espace.">
              <Dashboard />
            </ProtectedRoute>
          } />

          {/* Admin uniquement */}
          <Route path="/admin" element={
            <ProtectedRoute message="Accès administrateur requis.">
              <Admin />
            </ProtectedRoute>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <Layout />
      </AuthProvider>
    </BrowserRouter>
  );
}
