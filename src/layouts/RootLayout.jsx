import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { setSecteurs } from '../redux/secteursSlice';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Toast from '../components/Toast';

export default function RootLayout() {
  const dispatch = useDispatch();

  // on charge les secteurs une fois pour toutes les pages
  useEffect(() => {
    async function fetchSecteurs() {
      try {
        const res = await api.get('/secteurs');
        dispatch(setSecteurs(res.data));
      } catch (err) {
        console.error('Secteurs non charges', err.message);
      }
    }
    fetchSecteurs();
  }, [dispatch]);

  return (
    <div className="page">
      <Navbar />
      <main className="container contenu">
        <Outlet />
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
