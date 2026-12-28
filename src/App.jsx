import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Accueil from './pages/Accueil';
import SecteurPage from './pages/SecteurPage';
import IdeeDetail from './pages/IdeeDetail';
import IdeeCreate from './pages/IdeeCreate';
import IdeeEdit from './pages/IdeeEdit';
import Classement from './pages/Classement';
import Profil from './pages/Profil';
import AdminIdees from './pages/AdminIdees';
import AdminMembres from './pages/AdminMembres';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* toutes ces pages demandent une connexion */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <RootLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Accueil />} />
        <Route path="secteurs/:id" element={<SecteurPage />} />
        <Route path="idees/:id" element={<IdeeDetail />} />
        <Route path="idees/:id/modifier" element={<IdeeEdit />} />
        <Route path="nouvelle" element={<IdeeCreate />} />
        <Route path="classement" element={<Classement />} />
        <Route path="profil" element={<Profil />} />
        <Route path="admin" element={<AdminRoute><AdminIdees /></AdminRoute>} />
        <Route path="admin/membres" element={<AdminRoute><AdminMembres /></AdminRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
