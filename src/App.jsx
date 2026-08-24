import "./App.css";
import { BrowserRouter, Routes, Route,Link } from "react-router-dom";
import { MovieProvider } from "./context/MovieContext";

import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Favourites from "./pages/Favourites";

function App() {
  return (
    <MovieProvider>
    <BrowserRouter>
    <nav>
      <Link to ="/">Home</Link>
      <Link to ="/favourites">❤️ Favorites</Link> 
    </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </BrowserRouter>
    </MovieProvider>
  );
}

export default App;