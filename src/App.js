import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Recipes from './pages/Recipes';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import RecipeInfo from './pages/RecipeInfo';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/recipeinfo" element={<RecipeInfo />}></Route>
          <Route path="/recipes" element={<Recipes />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
          <Route path="/" element={<Home />}></Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
