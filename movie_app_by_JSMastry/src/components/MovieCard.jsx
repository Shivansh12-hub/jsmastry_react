import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div
      className="movie-card cursor-pointer"
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
    >
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-movie.png"}
        alt={movie.Title}
        onError={(e) => {
          e.target.onerror = null; 
          e.target.src = "/no-movie.png"; // Fallback image if Amazon CDN fails
        }}
      />
      <div className="mt-4">
        <h3>{movie.Title}</h3>
        <div className="content">
          <p className="year">{movie.Year}</p>
          <span>•</span>
          <p className="capitalize">{movie.Type}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;