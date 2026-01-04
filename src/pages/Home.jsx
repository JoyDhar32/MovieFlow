import { useEffect, useState } from "react";

import { useDebounce } from "react-use";
import { updateSearchCount } from "../appwrite.js";
import Filters from "../components/Filters.jsx";
import Search from "../components/Search.jsx";
import MovieCard from "../components/MovieCard.jsx";
import Spinner from "../components/Spinner.jsx";
const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const Home = () => {
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [movieList, setMovieList] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [filters, setFilters] = useState({
    genre: "",
    year: "",
    rating: "",
    type: "movie",
  });

  // Debounce the search term to prevent making too many API requests
  // by waiting for the user to stop typing for 500ms
  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]);

  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const endpointBase = filters.type === "tv" ? "tv" : "movie";
      let endpoint = query
        ? `${API_BASE_URL}/search/${endpointBase}?query=${encodeURIComponent(
            query
          )}`
        : `${API_BASE_URL}/discover/${endpointBase}?sort_by=popularity.desc`;

      if (!query) {
        const params = new URLSearchParams();

        if (filters.genre) params.append("with_genres", filters.genre);
        if (filters.rating) params.append("vote_average.gte", filters.rating);
        if (filters.year) params.append("primary_release_year", filters.year);

        endpoint += `&${params.toString()}`;
      }

      const response = await fetch(endpoint, API_OPTIONS);
      if (!response.ok) throw new Error("Failed to fetch movies");

      const data = await response.json();
      setMovieList(data.results || []);

      if (query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0]);
      }
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage("Error fetching movies. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm, filters]);

  // useEffect(() => {
  //   if (!debouncedSearchTerm) {
  //     fetchMovies();
  //   }
  // }, [filters]);

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          {/* <img src="./hero.png" alt="Hero Banner" /> */}
          {/* <h2>
            Streamlined <span className="text-gradient">Movie Discovery</span>{" "}
            for Real Fans
          </h2> */}
          <Filters filters={filters} setFilters={setFilters} />

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {/* {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )} */}

        <section className="all-movies">
          <h2 className="mt-8 text-center">Movies & Series</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default Home;
