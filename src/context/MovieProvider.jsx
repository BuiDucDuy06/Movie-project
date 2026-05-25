import { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import YouTube from "react-youtube";
import Modal from 'react-modal';
import { Tooltip } from 'react-tooltip'; // Sử dụng Tooltip từ react-tooltip

// Cấu hình cho YouTube player
const opts = {
  height: '390',
  width: '640',
  playerVars: {
    autoplay: 1,  // Tự động phát trailer khi mở
  },
};

const MovieContext = createContext();

const MovieProvider = ({ children }) => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [trailerKey, setTrailerKey] = useState('');
  const [currentTitle, setCurrentTitle] = useState('');
  const [user, setUser] = useState(null); // Lưu trữ thông tin người dùng

  // Lấy thông tin người dùng từ localStorage (nếu có) khi trang tải lại
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');
    if (storedToken && storedUsername) {
      setUser({ username: storedUsername, token: storedToken });
    }
  }, []);

  // Hàm login để cập nhật thông tin người dùng
  const login = async ({ email, password }) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
  
      if (!response.ok) {
        const errorMessage = await response.text();
        console.error('Lỗi phản hồi:', errorMessage);
        const parsedError = JSON.parse(errorMessage);
        throw new Error(`Đăng nhập thất bại! Mã lỗi: ${response.status}, Chi tiết: ${parsedError.message}`);
      }
  
      const data = await response.json();
      console.log('API Response:', data);
  
      if (data.token) {
        const username = data.username || 'Tên người dùng không có sẵn';
        setUser({ username, token: data.token });
  
        localStorage.setItem('username', username);
        localStorage.setItem('token', data.token);
  
        alert('Đăng nhập thành công!');
      } else {
        alert('Lỗi: Không có token trong phản hồi!');
      }
    } catch (error) {
      console.error('Lỗi đăng nhập:', error);
      alert(`Đăng nhập thất bại: ${error.message || 'Vui lòng thử lại!'}`);
    }
  };
  
  // Hàm logout để xóa thông tin người dùng
  const logout = () => {
    setUser(null);
    localStorage.removeItem('username');
    localStorage.removeItem('token');
  };
  const register = async (userData) => {
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const data = await response.json();
      if (data.message === 'Đăng ký thành công') {
        alert('Đăng ký thành công!');
        navigate('/login'); // Điều hướng đến trang đăng nhập
      } else {
        alert(`Đăng ký thất bại: ${data.message}`);
      }
    } catch (error) {
      console.error('Registration error:', error);
    }
  };
  

  const handleTrailer = async (id) => {
    try {
      setTrailerKey('');  // Reset trailerKey
      setCurrentTitle(''); // Reset title

      // API lấy trailer
      const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
      const url2 = `https://api.themoviedb.org/3/movie/${id}?language=vi`;

      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`, // Sử dụng API Key từ env
        },
      };

      const response = await fetch(url, options);
      const data = await response.json();

      // Kiểm tra nếu có trailer
      if (data?.results?.length > 0) {
        setTrailerKey(data.results[0]?.key);
      } else {
        console.log('No trailer available');
      }

      const response2 = await fetch(url2, options);
      const data2 = await response2.json();

      // Lấy tên phim từ API
      setCurrentTitle(data2?.title || data2?.original_title || 'Unknown');
      setModalIsOpen(true); // Mở modal khi có dữ liệu

    } catch (error) {
      console.error('Lỗi khi lấy dữ liệu:', error);
    }
  };
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <MovieContext.Provider value={{ handleTrailer, user, login, logout, register, scrollToTop}}>
      {children}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        style={{
          overlay: { 
            position: 'fixed', 
            zIndex: 999 
          },
          content: { 
            top: "50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            marginRight: "-50%",
            transform: "translate(-50%, -50%)",
            borderRadius: '16px' 
          },
        }}
        contentLabel="Movie Trailer Modal"
      >
        <div className="flex items-center justify-between pl-4 mb-4">
          {/* Tiêu đề phim */}
          <h2
            className="text-red-700 text-3xl font-bold truncate max-w-sm cursor-default "
            data-tooltip-id="movie-title-tooltip" // Tooltip cho tên phim
            data-tooltip-content={currentTitle}
          >
            {currentTitle || 'Loading...'}
          </h2>
          <button
            onClick={() => setModalIsOpen(false)}
            className="p-2 text-white bg-red-700 font-bold text-md rounded-lg"
          >
            Đóng
          </button>
        </div>
        
        {/* Hiển thị trailer */}
        {trailerKey ? (
          <YouTube videoId={trailerKey} opts={opts} />
        ) : (
          <div className="text-center text-gray-500">No trailer available</div>
        )}
      </Modal>

      {/* Tooltip component */}
      <Tooltip id="movie-title-tooltip"className="z-[9999]"/>
    </MovieContext.Provider>
  );
};

MovieProvider.propTypes = {
  children: PropTypes.node,
  };

export { MovieContext, MovieProvider };
