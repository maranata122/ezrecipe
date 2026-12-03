import React from 'react';
import Logo from '../assets/chef-ok-okay-sign-cartoon-600nw-2345121787.webp';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import SignoutNav from './SignoutNav';
import RecipeinfoNav from './RecipeinfoNav';
import MenuBar from './MenuBar';

function Navigation() {
  const [isSignedIn, setIsSignedIn] = React.useState(false);
  const [userName, setUserName] = React.useState('');
  const diplaySingnoutNav = isSignedIn ? (
    <SignoutNav userName={userName} />
  ) : null;

  return (
    <div>
      {diplaySingnoutNav}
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
          <MenuBar />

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
