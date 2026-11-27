
import { NavLink, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';

  const handleLogout = () => {
    sessionStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h2>Bitcoin Tracker</h2>

      <div className="nav-links">
        {isLoggedIn && (
          <>
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/bitcoin-rates">Bitcoin Rates</NavLink>

            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {!isLoggedIn && <NavLink to="/login">Login</NavLink>}
      </div>
    </nav>
  );
}

export default Navbar;
