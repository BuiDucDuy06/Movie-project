import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { MovieContext } from "../context/MovieProvider";

const Detail = () => {
  const { id } = useParams();
  const { handleTrailer } = useContext(MovieContext);
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetail = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?language=vi`,
          {
            headers: {
              accept: "application/json",
              Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
            },
          }
        );
        const data = await response.json();
        setMovie(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setLoading(false);
      }
    };

    fetchMovieDetail();
  }, [id]);

  if (loading) 
    return <div className="text-white text-center text-xl">Loading...</div>;
  if (!movie) 
    return <div className="text-white text-center text-xl">Movie not found.</div>;

  return (
    <div className="p-10 text-white bg-black/80 min-h-screen">
      <div className="flex flex-col md:flex-row items-start gap-8">
        {/* Poster */}
        <img
          src={`${import.meta.env.VITE_IMG_URL}${movie.poster_path}`}
          alt={movie.title}
          className="w-full max-w-sm rounded-xl shadow-lg"
        />

        {/* Movie Info */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
          <p className="text-lg text-gray-300 leading-relaxed">{movie.overview}</p>
          <div className="mt-6 space-y-3">
            <p>
              <span className="font-semibold">Release Date:</span>{" "}
              {movie.release_date || "Unknown"}
            </p>
            <p>
              <span className="font-semibold">Genres:</span>{" "}
              {movie.genres?.map((genre) => genre.name).join(", ") || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Rating:</span>{" "}
              {movie.vote_average ? `${movie.vote_average}/10` : "N/A"}
            </p>
            <p>
              <span className="font-semibold">Thời lượng:</span>{" "}
              {movie.runtime ? `${movie.runtime} phút` : "N/A"}
            </p>
          </div>

          {/* Trailer Button */}
          <button
            onClick={() => handleTrailer(id)}
            className="mt-6 px-4 py-3 bg-red-700 text-white font-bold rounded-lg hover:bg-red-800 transition"
          >
            Watch Trailer
          </button>
        </div>
      </div>
    </div>
  );
};

export default Detail;
