import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, useLocation } from 'react-router-dom';

function MenuBar({ isLoggedIn = false, onLogout, loading = false }) {
  const location = useLocation();

  function openMenu() {
    document.body.classList.add('menu--open');
  }

  function closeMenu() {
    document.body.classList.remove('menu--open');
  }

  function logoutFromMenu() {
    closeMenu();

    if (onLogout) {
      onLogout();
    }
  }

  const menuLinks = [
    {
      name: 'Home',
      path: '/',
    },
    {
      name: 'Recipes',
      path: '/recipes',
    },
  ];

  return (
    <>
      <button type="button" className="btn__menu" onClick={openMenu}>
        <FontAwesomeIcon icon="bars" />
      </button>

      <div className="menu__backdrop">
        <button
          type="button"
          className="btn__menu btn__menu--close"
          onClick={closeMenu}
        >
          <FontAwesomeIcon icon="times" />
        </button>

        <ul className="menu__links">
          {menuLinks
            .filter((link) => {
              if (
                link.path === '/recipes' &&
                location.pathname.startsWith('/recipes')
              ) {
                return false;
              }

              return link.path !== location.pathname;
            })
            .map((link) => (
              <li className="menu__list" key={link.path}>
                <Link to={link.path} className="menu__link" onClick={closeMenu}>
                  {link.name}
                </Link>
              </li>
            ))}

          {isLoggedIn ? (
            <li className="menu__list">
              <button
                type="button"
                className="menu__link menu__link--logout"
                onClick={logoutFromMenu}
                disabled={loading}
              >
                {loading ? 'Logging out...' : 'Logout'}
              </button>
            </li>
          ) : location.pathname !== '/login' ? (
            <li className="menu__list">
              <Link
                to="/login"
                className="menu__link menu__link--login"
                onClick={closeMenu}
              >
                Login
              </Link>
            </li>
          ) : null}
        </ul>
      </div>
    </>
  );
}

export default MenuBar;
