import React, { useEffect, useState } from "react";
import MovieCard from "../compoennts/MovieCard";
import "../css/Home.css";
import { getPopularMovies, searchMovies } from "../services/api";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        // console.log(popularMovies);

        setMovies(popularMovies);
      } catch (error) {
        setError(error.message);
        console.error("Error fetching popular movies:", error);
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  //   const movies = [
  //     { id: 1, title: "John wick", release_date: "2020",img:"https://imgs.search.brave.com/elUhyc97gAXfIVq3VwrxEOTWuQlRM7RyzT-R7RhN55s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzYWZhcmku/Y29tL2ltYWdlL2pv/aG4td2ljay0yMDIz/LXdhbGxwYXBlci5q/cGc" },
  //     { id: 2, title: "Dude", release_date: "2025" , img : "https://imgs.search.brave.com/Q_DiDDGAj0e3hrDYtXAuZU0ZhDblwP_kZLK6jWKPQVM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuZmlsbWliZWF0/LmNvbS9waC1iaWcv/MjAyNS8xMC9kdWRl/MTc2MDA5MTM0NF8w/LmpwZw"},
  //     { id: 3, title: "Love Insurance Kompany", release_date: "2026", img: "https://imgs.search.brave.com/DDJIGuVUP6Oj6NtukkwdH8GhQdvdJPjmREQPtfvukpQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9rZ2Np/bmVtYXMuY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI1LzAy/L2xpay0zLTEucG5n" },
  //     { id: 4, title: "Karupu", release_date: "2026", img : "https://imgs.search.brave.com/IqcVk5srRlCMjYcjQ7GjceViywhzOH4fgq46oBX9WhA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuZmlsbWliZWF0/LmNvbS9waC1iaWcv/MjAyNi8wNS9rYXJ1/cHB1MTc3Nzg5NTA0/OF8xLmpwZWc" },
  //   ];

  const handleSearch = async(e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return
    if(loading) return
    setLoading(true)

    try{
        const searchResults = await searchMovies(searchQuery)
        setMovies(searchResults)
        setError(null)
    }
    catch(err){
        console.log(err)
        setError("failed to search movies")

    }finally{
        setLoading(false)
    }
    setSearchQuery("");
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} action="" className="search-form">
        <input
          type="text"
          placeholder="Search for movies"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading....</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
