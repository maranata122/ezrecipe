import React from 'react';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <>
      <section id="landing-page">
        <div className="container landing-page__container">
          <div className="row landing-page__row">
            <div className="section__text">
              <h1 className="section__title">Ez Recipe</h1>
              <h2 className="section__sub--title">
                Simple Recipes.Real Flavor
              </h2>
              <p className="section__para">
                Find quick, delicious recipes without the stress.
                <br />
                Search by
                <span className="section__para--color">
                  meal type, sort by servings,{' '}
                </span>
                and cook
                <br />
                <span className="section__para--middle">with confidence.</span>
              </p>
              <Link to="/recipes" className="anchor__link anchor__link--hover">
                Start cooking in seconds
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Landing;
