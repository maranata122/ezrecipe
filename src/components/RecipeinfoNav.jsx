import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/chef-ok-okay-sign-cartoon-600nw-2345121787.webp';

function RecipeinfoNav() {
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

        <ul className="anchor__link--list">
          <li>
            <Link to="/recipes" className="">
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

export default RecipeinfoNav;
