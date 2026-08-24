import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/movieApi";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { MovieContext } from "../context/MovieContext"; 

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();
  const { favourites, setFavourites } = useContext(MovieContext);
 const isFavourite = movie
  ? favourites.some((fav) => fav.imdbID === movie.imdbID)
  : false;
  const addtoFavourites = () => {
  const alreadyFavourite = favourites.some(
    (fav) => fav.imdbID === movie.imdbID
  );

  if (alreadyFavourite) {
    return;
  }

  setFavourites((prev) => [...prev, movie]);
};

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieDetails(id);

        console.log("Movie details:", data);

        setMovie(data);
      } catch (error) {
        console.error("Failed to fetch movie:", error);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }
  return (
  <div className="movie-details">
    <button onClick={() => navigate(-1)}>
      ← Back
    </button>
    <button onClick={addtoFavourites}>
  {isFavourite ? "❤️ Added to Favorites" : "❤️ Add to Favorites"}
</button>

    <div className="movie-details-content">
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="movie-details-poster"
      />

      <div className="movie-details-info">
        <h1>{movie.Title}</h1>

        <p className="rating">
          ⭐ {movie.imdbRating} / 10
        </p>

        <p>
          {movie.Year} • {movie.Runtime}
        </p>

        <p>{movie.Genre}</p>

        <p>
          <strong>Director:</strong> {movie.Director}
        </p>

        <p>
          <strong>Actors:</strong> {movie.Actors}
        </p>

        <div className="plot">
          <h2>Plot</h2>
          <p>{movie.Plot}</p>
        </div>
      </div>
    </div>
  </div>
);
}

export default MovieDetails;