import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/chef-ok-okay-sign-cartoon-600nw-2345121787.webp';
import MenuBar from './MenuBar';

function SignupNav() {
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
        <MenuBar />

        <ul className="anchor__link--list">
          <li>
            <Link to="/login" className="">
              <button className="logo--recipe-page-btn">
                <span className="logo--recipe-page-btn-text">← Back</span>
              </button>
            </Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default SignupNav;
