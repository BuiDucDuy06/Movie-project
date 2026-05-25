import PropTypes from "prop-types";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useContext } from "react";
import { Tooltip } from "react-tooltip";
import { Link } from "react-router-dom"; // Import Link để điều hướng
import { MovieContext } from "../context/MovieProvider";

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 10,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1300 },
    items: 6,
  },
  tablet: {
    breakpoint: { max: 1300, min: 850 },
    items: 4,
  },
  mobile_1: {
    breakpoint: { max: 600, min: 0 },
    items: 2,
  },
};

const MoviesList = ({ title, data, currentTitle }) => {
  return (
    <div className="text-white p-10 bg-black/60">
      <h2 className="uppercase text-3xl font-bold mb-3">{title}</h2>
      <Carousel responsive={responsive} className="flex items-center space-x-4">
        {data &&
          data.length > 0 &&
          data.map((item) => (
            <div key={item.id} className="w-[200px] h-[350px] relative group">
              <Link to={`/movie/${item.id}`}>
                <div className="w-full h-5/6 cursor-pointer px-[2px] group-hover:scale-105 transition-transform duration-200 ease-in-out">
                  <img
                    src={`${import.meta.env.VITE_IMG_URL}${item.poster_path}`}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              </Link>
              <div className="absolute h-1/6 pt-4">
                <p
                  className="uppercase font-bold text-md text-white truncate max-w-[200px]"
                  data-tooltip-id="movie-title-tooltip"
                  data-tooltip-content={item.title || item.original_title}
                >
                  {item.title || item.original_title}
                </p>
                <Tooltip id="movie-title-tooltip" />
              </div>
            </div>
          ))}
      </Carousel>
    </div>
  );
};

MoviesList.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.array,
};

export default MoviesList;
