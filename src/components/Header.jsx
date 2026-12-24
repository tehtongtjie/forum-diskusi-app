import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function Header({ user = null, isChecking, onLogout }) {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand">Lesehan</Link>
        <nav>
          <Link to="/leaderboards">Peringkat</Link>
          {!isChecking && user && (
            <>
              <span className="user-name">{user.name}</span>
              <button type="button" className="link-button" onClick={onLogout}>Keluar</button>
            </>
          )}
          {!isChecking && !user && (
            <>
              <Link to="/login">Masuk</Link>
              <Link to="/register">Daftar</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

Header.propTypes = {
  user: PropTypes.shape({ name: PropTypes.string.isRequired }),
  isChecking: PropTypes.bool.isRequired,
  onLogout: PropTypes.func.isRequired,
};
