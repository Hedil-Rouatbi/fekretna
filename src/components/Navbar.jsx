import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const lien = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="container navbar-contenu">
        <Link to="/" className="logo">Fekretna</Link>
        <nav className="nav-liens">
          <NavLink to="/" end className={lien}>Idées</NavLink>
          <NavLink to={`/secteurs/${user.secteur}`} className={lien}>Mon secteur</NavLink>
          <NavLink to="/classement" className={lien}>Classement</NavLink>
          {user.role === 'admin' && (
            <>
              <NavLink to="/admin" end className={lien}>Suivi</NavLink>
              <NavLink to="/admin/membres" className={lien}>Membres</NavLink>
            </>
          )}
        </nav>
        <div className="nav-liens">
          <NavLink to="/profil" className={lien}>{user.name}</NavLink>
          <button className="nav-link" onClick={handleLogout}>Déconnexion</button>
        </div>
      </div>
    </header>
  );
}
