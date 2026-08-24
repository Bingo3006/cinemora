import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
function Favourites() {
    const { favourites,setFavourites } = useContext(MovieContext);
    const removeFromFavourites = (id) => {
        setFavourites((prev) => prev.filter((movie) => movie.imdbID !== id )
    );
    };
    return (
        <div className="favourite-page">
            <div className="favourites-header">
            <h1>❤️My Favourite</h1>
            {favourites.length > 0  && (
                <p>
                    {favourites.length} {" "}
                    {favourites.length === 1 ? "movie" : "movies"} saved
                </p>
            )}
            </div>
            {favourites.length === 0 ? (
                <div className="empty-favoyrites">
                    <h2>No Favourites Yet</h2>
                <p>start exploring movies and add your favourites here.</p>
                </div>
            ) : (
                <div className="favourites-grid">
          {favourites.map((movie) => (
            <div className="favourite-item" key={movie.imdbID}>
              <MovieCard movie={movie} />

              <button
                className="remove-favourite"
                onClick={() => removeFromFavourites(movie.imdbID)}
              >
                🗑️ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;