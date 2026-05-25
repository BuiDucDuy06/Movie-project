import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // Thêm trạng thái loading

  const navigate = useNavigate();

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    
    if (!username || !email || !password) {
      alert('Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    setLoading(true); // Bắt đầu quá trình đăng ký
    try {
      const userData = {
        username,
        email,
        password,
      };

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      if (response.ok) {
        alert('Đăng ký thành công!'); // Hiển thị thông báo thành công
        navigate('/login'); // Chuyển hướng đến trang đăng nhập
      } else {
        alert(`Đăng ký thất bại: ${data.message || 'Vui lòng thử lại!'}`);
      }
    } catch (error) {
      alert('Không thể kết nối đến máy chủ. Vui lòng thử lại sau!');
      console.error('Lỗi mạng:', error);
    } finally {
      setLoading(false); // Kết thúc quá trình đăng ký
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 mb-[42px] p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-semibold text-center mb-6">Đăng Ký</h2>
      <form onSubmit={handleRegisterSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Tên người dùng"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700"
          />
        </div>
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
            {loading ? 'Đang xử lý...' : 'Đăng ký'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
