import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { count } = useReadingList();

  return (
    <header className="app-header">
      <Link to="/" className="logo">
        📚 PLP Library
      </Link>

      <nav className="nav-links">
        <Link to="/">Catalog</Link>

        {isAuthenticated && (
          <>
            <Link to="/reading-list">
              My List {count > 0 && <span className="badge">{count}</span>}
            </Link>
            <Link to="/book-space">Book a Space</Link>
          </>
        )}

        {isAuthenticated ? (
          <div className="user-menu">
            <span className="user-name">{user?.email}</span>
            <button onClick={logout} className="btn-logout">
              Log out
            </button>
          </div>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
