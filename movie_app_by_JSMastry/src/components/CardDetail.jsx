import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const BASE_API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const CardDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovieDetails = async () => {
      try {
        const response = await fetch(`${BASE_API_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
        const data = await response.json();
        setDetails(data);
      } catch (error) {
        console.error("Failed to fetch details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) getMovieDetails();
  }, [id]);

  if (loading) return <div className="text-white p-10">Loading movie details...</div>;
  if (!details) return <div className="text-white p-10">Movie details not found.</div>;

  return (
    <div className="p-8 text-white max-w-4xl mx-auto">
      <button 
        onClick={() => navigate("/")} 
        className="bg-purple-600 px-4 py-2 rounded mb-6 text-sm font-semibold hover:bg-purple-700"
      >
        ← Back to Movies
      </button>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <img 
          src={details.Poster !== "N/A" ? details.Poster : "/no-movie.png"} 
          alt={details.Title} 
          className="w-full md:w-72 rounded-lg shadow-lg"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{details.Title} ({details.Year})</h1>
          <p className="text-gray-400 mb-4">{details.Genre} • {details.Runtime}</p>
          
          <div className="mb-4">
            <span className="text-yellow-400 font-bold">⭐ {details.imdbRating}</span> / 10
          </div>

          <p className="text-gray-300 mb-4">{details.Plot}</p>
          
          <div className="space-y-1 text-sm text-gray-400">
            <p><strong className="text-white">Director:</strong> {details.Director}</p>
            <p><strong className="text-white">Cast:</strong> {details.Actors}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetail;