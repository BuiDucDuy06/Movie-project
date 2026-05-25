import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MoviesAll() {
  const [moviesPopular, setMoviesPopular] = useState([]);
  const [moviesTopRated, setMoviesTopRated] = useState([]);
  const [moviesUpcoming, setMoviesUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [moviesPerPage] = useState(10);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const options = {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
          },
        };

        const urlPopular = "https://api.themoviedb.org/3/movie/popular?language=vi&page=1";
        const urlTopRated = "https://api.themoviedb.org/3/movie/top_rated?language=vi&page=1";
        const urlUpcoming = "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1";

        const [resPopular, resTopRated, resUpcoming] = await Promise.all([
          fetch(urlPopular, options),
          fetch(urlTopRated, options),
          fetch(urlUpcoming, options),
        ]);

        const dataPopular = await resPopular.json();
        const dataTopRated = await resTopRated.json();
        const dataUpcoming = await resUpcoming.json();

        setMoviesPopular(dataPopular.results);
        setMoviesTopRated(dataTopRated.results);
        setMoviesUpcoming(dataUpcoming.results);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const allMovies = [...moviesPopular, ...moviesTopRated, ...moviesUpcoming];

  // Pagination logic
  const indexOfLastMovie = currentPage * moviesPerPage;
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
  const currentMovies = allMovies.slice(indexOfFirstMovie, indexOfLastMovie);

  const totalPages = Math.ceil(allMovies.length / moviesPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (loading) {
    return <div className="text-center text-white">Loading...</div>;
  }

  return (
    <div className="p-8 bg-black min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">All Movies</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {currentMovies.map((movie) => (
          <Link
            to={`/movie/${movie.id}`}
            key={movie.id}
            className="block rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={`${import.meta.env.VITE_IMG_URL}${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-64 object-cover"
            />
            <h2 className="text-lg font-semibold mt-2 px-2">{movie.title}</h2>
          </Link>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center items-center mt-6 space-x-4">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-700 text-white rounded-lg disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-lg font-bold">Page {currentPage} of {totalPages}</span>
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-700 text-white rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default MoviesAll;
