import { useState, useEffect } from "react";
import "./App.jsx";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { MovieProvider } from "./context/MovieProvider.jsx";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./components/Pages/Home.jsx";
import About from "./components/Pages/About.jsx";
import Contact from "./components/Pages/Contact.jsx";
import Privacy from "./components/Pages/Privacy.jsx";
import Register from "./components/User/Register.jsx";
import Login from "./components/User/Login.jsx";
import Detail from "./components/Detail.jsx";
import DetailBanner from "./components/DetailBanner.jsx";
import MoviesAll from "./components/MoviesAll.jsx";

function App() {
  const [movieSearch, setMovieSearch] = useState([]);

  const handleSearch = async (searchVal) => {
    setMovieSearch([]); // Clear previous search
    const url = `https://api.themoviedb.org/3/search/movie?query=${searchVal}&include_adult=false&language=vi&page=1`;
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
      },
    };
    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setMovieSearch(data.results);
    } catch (error) {
      console.log(error);
    }
  };

  const resetSearch = () => {
    setMovieSearch([]); // Reset search state
  };

  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      setMovieSearch([]); // Reset data when navigating to Home
    }
  }, [location.pathname]);

  return (
    <MovieProvider>
      <div className="bg-cover bg-center bg-gradient-to-b from-gray-950 to-gray-900 h-full object-cover  pt-[80px]">
        <Header onSearch={handleSearch} onHomeClick={resetSearch} />
        <Routes>
          <Route
            path="/"
            element={<Home movieSearch={movieSearch} setMovieSearch={setMovieSearch} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/movie/:id" element={<Detail />} />
          <Route path="/detailbanner" element={<DetailBanner />} />
          <Route path="/moviesall" element={<MoviesAll />} />
        </Routes>
        <Footer />
      </div>
    </MovieProvider>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}