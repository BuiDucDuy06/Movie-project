import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { MovieContext } from '../../context/MovieProvider';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);  // Đảm bảo state loading được quản lý đúng
  const { login } = useContext(MovieContext); // Lấy hàm login từ MovieContext
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Vui lòng nhập email và mật khẩu!');
      return;
    }

    setLoading(true);

    try {
      // Gọi login từ MovieContext thay vì viết lại logic fetch
      await login({ email, password });
      navigate('/'); // Chuyển hướng sau khi đăng nhập thành công
    } catch (error) {
      console.error('Lỗi đăng nhập:', error);
    } finally {
      setLoading(false);  // Tắt loading sau khi xử lý
    }
  };
  
  return (
    <div className="max-w-md mx-auto mt-10 mb-[100px] p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-semibold text-center mb-6">Đăng Nhập</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700"
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700"
          />
        </div>
        <div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 text-white font-semibold rounded-lg ${loading ? 'bg-gray-400' : 'bg-red-700'}`}
          >
            {loading ? 'Đang xử lý...' : 'Đăng nhập'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
