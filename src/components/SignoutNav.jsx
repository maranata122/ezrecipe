import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../assets/chef-ok-okay-sign-cartoon-600nw-2345121787.webp';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/init';
import MenuBar from './MenuBar';

function SignoutNav({ userName }) {
  const navigate = useNavigate();
  const [logoutMessage, setLogoutMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);
      setLogoutMessage('Logging out...');

      await signOut(auth);

      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      console.error('Error signing out:', error);
      setLogoutMessage('Something went wrong while signing out.');
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (logoutMessage && !loading) {
      const timer = setTimeout(() => {
        setLogoutMessage('');
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [logoutMessage, loading]);

  return (
    <section id="navigation">
      <nav>
        <div className="logo">
          <img
            src={Logo}
            className="logo__image"
            alt="An image of a chef with ok hand gesture"
          />
          <h1 className="logo__text">Ez Recipe</h1>
        </div>

        {loading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p className="loading-text">Logging out...</p>
          </div>
        )}

        <h2 className="username">Hi, {userName}!</h2>
        <MenuBar isLoggedIn={true} onLogout={handleLogout} loading={loading} />

        <ul className="anchor__link--list">
          <li>
            <Link to="/" className="">
              <button className="logo--recipe-page-btn">
                <span className="logo--recipe-page-btn-text">← Back</span>
              </button>
            </Link>
          </li>

          <li>
            <button
              className="logo--recipe-page-btn"
              onClick={handleLogout}
              disabled={loading}
            >
              <span className="logo--recipe-page-btn-text">
                {loading ? 'Logging out...' : 'Logout'}
              </span>
            </button>
          </li>
        </ul>

        {logoutMessage && <p className="logout-message">{logoutMessage}</p>}
      </nav>
    </section>
  );
}

export default SignoutNav;
