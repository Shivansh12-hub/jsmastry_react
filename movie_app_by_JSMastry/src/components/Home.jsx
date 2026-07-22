import { useState, useEffect } from "react";
import Search from "../components/Search";
import Spinner from "../components/Spinner";
import MovieCard from "../components/MovieCard";

const BASE_API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Debounce logic: update debouncedSearchTerm 500ms after user stops typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const fetchMovies = async (query = "") => {
  setIsLoading(true);
  setErrorMessage("");

  try {
    const endpoint = `${BASE_API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(
      query || "Batman"
    )}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }

    const data = await response.json();

    if (data.Response === "False") {
      setErrorMessage(data.Error || "No movies found.");
      setMovieList([]);
      return;
    }

    setMovieList(data.Search || []);
  } catch (error) {
    console.error(error);
    // Show network specific feedback
    if (!navigator.onLine) {
      setErrorMessage("You are offline. Please check your internet connection.");
    } else {
      setErrorMessage("Network error. Please try again.");
    }
  } finally {
    setIsLoading(false);
  }
};

  // Fetch movies whenever debounced search term updates
  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="hero banner" />

          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>

          <Search
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </header>

        <section className="all-movies">
          <h2 className="mt-[20px]">All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default Home;