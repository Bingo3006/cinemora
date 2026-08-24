import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card-link">
      <div className="movie-card">
        <div className="movie-poster-container">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/250x350?text=No+Image"
            }
            alt={movie.Title}
          />

          <div className="movie-card-overlay">
            <span className="view-details">
              ▶ View Details
            </span>
          </div>
        </div>

        <div className="movie-card-info">
          <h3>{movie.Title}</h3>

          <div className="movie-meta">
            <span>📅 {movie.Year}</span>

            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <span className="movie-rating">
                ⭐ {movie.imdbRating}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;