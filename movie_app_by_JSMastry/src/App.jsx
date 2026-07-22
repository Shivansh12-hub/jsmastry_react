
import Search from './components/Search'
import { useState, useEffect } from 'react';

const BASE_API_URL = "https://www.omdbapi.com/";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;


const App = () => { 
  
  const [searchTerm, setSearchTerm] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(true)

  const fetchMovies = async () => {

    setIsLoading(true);
    setErrorMessage('');

  try {
    

    const endpoint = `${BASE_API_URL}?apikey=${API_KEY}&s=${
      searchTerm || "Batman"
    }`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }

    const data = await response.json();

    console.log(data);

    if (data.Response === "False") {
      setErrorMessage(data.Error);
      setMovieList([]);
      return;
    }
    setMovieList(data.Search || [])
    console.log(data.Search);

  } catch (error) {
    console.error(error);
    setErrorMessage("Failed to fetch movies.");
  }
  finally {
    setIsLoading(true);
    }
};
  

  useEffect(() => {
    
    fetchMovies();
    
    
  }, [])
  

  return (
    <main>
      <div className='pattern'/>
      <div className='wrapper'>
        <header>
          <img src="./hero.png" alt="hero banner"></img>
          <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without the Hassle</h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          
        </header>

        <section className='all-movies'>
          <h2>All Movie</h2>


          {isLoading ? (
            <p className='text-white'>Loading...</p>
          ) : errorMessage ? (<p className='text-red-500'>
            {errorMessage}
            </p> 
          )
              : (<ul>
                {movieList.map((movie) => (
                  <p key={movie.id} className='text-white'>{movie.imdbID}</p>
                ))}
          </ul>)
        }
        </section>
      
      </div>
    </main>
  )
}

export default App
