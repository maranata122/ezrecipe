import React, { useEffect } from 'react';
import Footer from '../components/Footer';
import LoginNav from '../components/LoginNav';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/init';
import SignoutNav from '../components/SignoutNav';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/init';
import Ratings from '../components/Ratings';

function Recipes() {
  const [loading, setLoading] = React.useState(true);
  const [recipes, setRecipes] = React.useState([]);
  const [isSignedIn, setIsSignedIn] = React.useState(false);
  const [userName, setUserName] = React.useState('');
  const [searchTerm, setSearchTerm] = React.useState('');

  const goToRecipe = (id) => {
    window.location.href = `/recipeinfo?id=${id}`;
  };

  const displayRecipes = isSignedIn ? recipes : recipes.slice(0, 6);
  const diplaySingnoutNav = isSignedIn ? (
    <SignoutNav userName={userName} />
  ) : (
    <LoginNav />
  );

  async function fetchRecipes() {
    const { data } = await axios.get(`https://dummyjson.com/recipes`);

    setRecipes(data.recipes);
  }

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);

    fetchRecipes();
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

  function filterRecipes(event) {
    const value = event.target.value;
    const sortedRecipes = [...recipes]; // making a copy of the recipes array to avoid mutating the state directly

    if (value === 'LOW_TO_HIGH') {
      sortedRecipes.sort((a, b) => a.servings - b.servings);
    } else if (value === 'HIGH_TO_LOW') {
      sortedRecipes.sort((a, b) => b.servings - a.servings);
    } else if (value === 'RATING') {
      sortedRecipes.sort((a, b) => b.rating - a.rating);
    }
    setRecipes(sortedRecipes);
  }

  function onSearchChange(event) {
    setSearchTerm(event.target.value);
  }
  async function searchRecipes() {
    if (!searchTerm.trim()) {
      fetchRecipes();
      return;
    }
    setLoading(true);
    console.log(searchTerm);
    try {
      const nameResponse = await axios.get(
        `https://dummyjson.com/recipes/search?q=${searchTerm}`
      );
      const mealTypeResponse = await axios.get(
        `https://dummyjson.com/recipes/meal-type/${searchTerm}`
      );
      const nameResults = nameResponse.data.recipes;
      const mealTypeResults = mealTypeResponse.data.recipes;
      const combinedResults = [...nameResults, ...mealTypeResults];
      const uniqueResults = Array.from(
        new Set(combinedResults.map((recipe) => recipe.id))
      ).map((id) => combinedResults.find((recipe) => recipe.id === id));
      setRecipes(uniqueResults);
    } catch (error) {
      console.error('Error searching recipes:', error);
    }
    setLoading(false);
  }
  return (
    <>
      {diplaySingnoutNav}

      <section id="header">
        <div className="container header__container">
          <div className="row header__row">
            <div className="header__elements">
              <div className="header__search">
                <input
                  type="text"
                  placeholder="Name, Meal Type"
                  className="search-bar"
                  value={searchTerm}
                  onChange={onSearchChange}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      searchRecipes();
                    }
                  }}
                />
                <div className="search__button">
                  <button className="search-btn" onClick={searchRecipes}>
                    <FontAwesomeIcon icon={faMagnifyingGlass} />
                  </button>
                </div>
              </div>
              <select id="filter" onChange={filterRecipes}>
                <option value="" disabled selected>
                  Sort
                </option>
                <option value="LOW_TO_HIGH">Serving Size, Low to High</option>
                <option value="HIGH_TO_LOW">Serving Size, High to Low</option>
                <option value="RATING">Rating, High to low</option>
              </select>
            </div>
          </div>
        </div>
        <div className="recipes">
          <i className="fas fa-spinner recipes__loading--spinner"></i>
        </div>
      </section>

      {/* <!-- RECIPES SECTION --> */}
      <section id="recipes">
        <div className="container recipe__container">
          <div className="row recipe__row">
            <div className="recipes">
              <i className="fas fa-spinner recipes__loading--spinner"></i>
            </div>
            <div className="recipe-list">
              {loading ? (
                <div className="recipes__loading">
                  <FontAwesomeIcon icon={faSpinner} />
                  <i className="fas fa-spinner recipes__loading--spinner"></i>
                </div>
              ) : (
                displayRecipes.map((recipe) => (
                  <div
                    className="recipe-card"
                    onClick={() => goToRecipe(recipe.id)}
                    key={recipe.id}
                  >
                    <div className="recipe-card__container">
                      <img
                        src={recipe.image}
                        alt="Image of food"
                        className="recipe-image"
                      />
                      <div className="recipe__text">
                        <p className="recipe__name">{recipe.name}</p>
                        <p className="recipe__para">
                          Meal Type: {recipe.mealType} <br />
                          Servings: {recipe.servings} <br />
                          Rating: <Ratings rating={recipe.rating} />
                          {recipe.rating}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
              {!isSignedIn && (
                <p className="signin-message">
                  🔒 Please sign in to see more recipes
                </p>
              )}
            </div>
          </div>

          {/* <!-- <div id="message-container"></div> --> */}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Recipes;
