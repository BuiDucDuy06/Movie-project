import PropTypes from 'prop-types';
import { useContext } from "react";
import { MovieContext } from '../context/MovieProvider';
import { Tooltip } from 'react-tooltip';
import { Link } from "react-router-dom";
  
const MovieSearch = ({title, data, currentTitle}) => {
  const {handleTrailer} = useContext(MovieContext)
   
  return (
      <div className="text-white p-10 bg-black/60">
            <h2 className="uppercase text-2xl font-bold mb-3">{title}</h2>
            <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5'>
                {data && data.map((item) => (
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
            </div>
      </div>
      
  )
}

MovieSearch.propTypes = {
    title: PropTypes.string,
    data: PropTypes.array,
  
};
export default MovieSearch