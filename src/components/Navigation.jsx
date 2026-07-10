import React from 'react';
import Logo from '../assets/chef-ok-okay-sign-cartoon-600nw-2345121787.webp';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import SignoutNav from './SignoutNav';
import RecipeinfoNav from './RecipeinfoNav';

function Navigation() {
  function openMenu() {
    document.body.classList.add('menu--open');
  }

  function closeMenu() {
    document.body.classList.remove('menu--open');
  }
  return (
    <div>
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
          <button className="btn__menu" onClick={openMenu}>
            <FontAwesomeIcon icon="bars" />
          </button>
          <div className="menu__backdrop">
            <button className="btn__menu btn__menu--close" onClick={closeMenu}>
              <FontAwesomeIcon icon="times" />
            </button>
            <ul className="menu__links">
              <li className="menu__list">
                <Link to="/recipes" className="menu__link">
                  Recipes
                </Link>
              </li>
              <li className="menu__list">
                <Link to="/login" className="menu__link anchor__link--login">
                  Login
                </Link>
              </li>
            </ul>
          </div>
          <ul className="anchor__link--list">
            <li className="anchor__links">
              <Link
                to="/recipes"
                className="anchor__link anchor__link--hover-effect"
              >
                Recipes
              </Link>
            </li>
            <li className="anchor__links">
              <Link
                to="/login"
                className="anchor__link anchor__link--hover-effect anchor__link--login"
              >
                Sign up/Login
              </Link>
            </li>
          </ul>
          <div className="social-media__link--list">
            <a href="https://www.youtube.com/">
              <FontAwesomeIcon
                icon={['fab', 'youtube']}
                className="fa-brands"
              />
            </a>
            <a href="https://x.com/">
              <FontAwesomeIcon
                icon={['fab', 'x-twitter']}
                className="fa-brands"
              />
            </a>
            <a href="https://www.facebook.com/">
              <FontAwesomeIcon
                icon={['fab', 'facebook-f']}
                className="fa-brands"
              />
            </a>
          </div>
        </nav>
      </section>
    </div>
  );
}

export default Navigation;
