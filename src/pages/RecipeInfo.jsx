import React from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/init';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/init';
import { useEffect } from 'react';
import SignoutNav from '../components/SignoutNav';
import LoginNav from '../components/LoginNav';
import Ratings from '../components/Ratings';

function RecipeInfo() {
  const [loading, setLoading] = React.useState(true);
  const [recipes, setRecipes] = React.useState(null);
  const [isSignedIn, setIsSignedIn] = React.useState(false);
  const [userName, setUserName] = React.useState('');

  const diplaySingnoutNav = isSignedIn ? (
    <SignoutNav userName={userName} />
  ) : (
    <LoginNav />
  );

  async function fetchRecipeInfo() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) {
      console.error('No recipe ID provided in the URL');
      return;
    }

    const { data } = await axios.get(`https://dummyjson.com/recipes/${id}`);

    setRecipes(data);
    console.log('Fetched recipe info:', data);
  }

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);

    fetchRecipeInfo();
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsSignedIn(true);

        const userDocRef = doc(db, 'users', user.uid);
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          setUserName(userData.name);
        } else {
          setIsSignedIn(false);
          console.warn('No user document found for email:', user.email);
          setUserName('');
        }
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);
  return (
    <>
      {diplaySingnoutNav}
      <section id="recipes">
        <div className="container recipe__container">
          <div className="row recipe__row">
            <div className="recipes">
              <i className="fas fa-spinner recipes__loading--spinner"></i>
            </div>
            <div className="recipe-list recipe-list--detail">
              <div className="recipe">
                <div className="recipe-card--details">
                  {loading ? (
                    <div className="recipes__loading">
                      <FontAwesomeIcon icon={faSpinner} />
                      <i className="fas fa-spinner recipes__loading--spinner"></i>
                    </div>
                  ) : (
                    recipes && (
                      <div key={recipes.id}>
                        <div className="recipe-card__container">
                          <img
                            // src="https://website.website"
                            src={recipes.image}
                            alt="Image of food"
                            className="recipe-image"
                          />
                          <div className="recipe__text">
                            <p className="recipe__name">{recipes.name}</p>
                            <p className="recipe__para">
                              Meal Type:{recipes.mealType} <br />
                              cuisine:{recipes.cuisine} <br />
                              Serving Size:{recipes.servings} <br />
                              Rating:
                              <Ratings rating={recipes.rating} />
                              {recipes.rating}
                            </p>
                            <h3>Prep Time:{recipes.prepTimeMinutes}</h3>
                            <h3>Cook Time:{recipes.cookTimeMinutes}</h3>
                            <h3>Ingredients</h3>
                            <ul>
                              {recipes.ingredients.map((i) => (
                                <li>{i}</li>
                              ))}
                            </ul>

                            <h3>Instructions</h3>
                            <ol>
                              {recipes.instructions.map((i) => (
                                <li id="instructions-list">{i}</li>
                              ))}
                            </ol>
                          </div>
                        </div>
                        <div id="message-container"></div>
                      </div>
                    )
                  )}
                  {!isSignedIn && (
                    <p className="signin-message">
                      🔒 Please sign in to see more recipes
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default RecipeInfo;
