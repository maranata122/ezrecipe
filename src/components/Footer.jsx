import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';

function Footer() {
  return (
    <>
      <footer>
        <div className="container footer__container">
          <div className="row footer__row">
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
            <p className="footer__text">
              © 2026 Ez Recipe. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
