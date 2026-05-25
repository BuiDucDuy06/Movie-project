import React, { useEffect, useState } from "react";
import Banner from "../Banner";
import MoviesList from "../MoviesList";
import MovieSearch from "../MovieSearch";
import MoviesAll from "../MoviesAll";

function Home({ movieSearch, setMovieSearch }) {
  const [movie, setMoviePopular] = useState([]);
  const [movietoprate, setMovieToprate] = useState([]);
  const [movieUpcoming, setMovieUpcoming] = useState([]);

  useEffect(() => {
    const fetchMovie = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        },
      };
      const url1 = "https://api.themoviedb.org/3/movie/popular?language=vi&page=1";
      const url2 = "https://api.themoviedb.org/3/movie/top_rated?language=vi&page=1";
      const url3 = "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1";


      const [res1, res2, res3] = await Promise.all([
        fetch(url1, options),
        fetch(url2, options),
        fetch(url3, options),
      ]);

      const data1 = await res1.json();
      const data2 = await res2.json();
      const data3 = await res3.json();

      setMoviePopular(data1.results);
      setMovieToprate(data2.results);
      setMovieUpcoming(data3.results);
    };

    fetchMovie();
  }, []);

  const allMovies = [...movie, ...movietoprate, ...movieUpcoming];

  return (
    <div>

        {movieSearch.length > 0 ? (
          <MovieSearch title={"Kết quả tìm kiếm"} data={movieSearch} />
        ) : (
          <>
            <Banner />
            <MoviesList title={"Phim sắp ra mắt"} data={movieUpcoming} />
            <MoviesList title={"Phim có đánh giá cao"} data={movietoprate} />
            <MoviesList title={"Phim Nổi bật"} data={movie} />
          </>
        )}

    </div>
  );
}

export default Home;