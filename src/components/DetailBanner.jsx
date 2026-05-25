import React from 'react'
import BannerTemp from '../assets/BannerTemp.jpg';
import Modal from 'react-modal';
import { useState } from 'react';

const DetailBanner = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    
  return (
    <div className="p-10 text-white bg-black/70 min-h-screen">
      <div className="flex flex-col md:flex-row items-start gap-8">
        {/* Poster */}
        <img
          src={BannerTemp}
          alt="BannerTemp"
          className="w-full max-w-sm rounded-xl"
        />

        {/* Movie Info */}
        <div>
          <h1 className="text-4xl font-bold">Arcane</h1>
          <p className="mt-4 text-lg text-gray-300">
            Arcane là một series hoạt hình của Netflix dựa trên tựa game nổi tiếng *League of Legends*.
            Phim kể về câu chuyện của hai thành phố song sinh Piltover và Zaun, nơi những xung đột công nghệ
            và phép thuật dẫn đến sự chia cắt giữa các nhân vật chính.
            Bộ phim nổi bật với hình ảnh đẹp mắt, câu chuyện sâu sắc và những cảnh hành động đầy cảm xúc. Được
            sản xuất bởi Riot Games và Fortiche, Arcane đã nhận được nhiều lời khen từ khán giả và các nhà
            phê bình trên toàn thế giới.
          </p>
          <div className="mt-6 space-y-2">
            <p>
              <span className="font-semibold">Release Date: 2021 - 11-6</span>
            </p>
            <p>
              <span className="font-semibold">Genres: Hoạt họa, Khoa học viễn tưởng, Truyền hình kỳ ảo, Kỳ ảo, Hành động, Chính kịch, Phiêu lưu, Siêu anh hùng</span>
            </p>
            <p>
              <span className="font-semibold">Rating: 8.9/10</span>
            </p>
            <p>
              <span className="font-semibold">Thời lượng: 9 tập</span>
            </p>
          </div>

          {/* Xem Trailer Button */}
          <button
            onClick={openModal}
            className="mt-6 px-4 py-3 bg-red-700 text-white font-bold rounded-lg hover:bg-red-800"
          >
            Xem Trailer
          </button>
        </div>
      </div>
        <Modal
            isOpen={isModalOpen}
            onRequestClose={closeModal}
        style={{
            overlay: {
            position: 'fixed',
            zIndex: 9999,
            },
            content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
            borderRadius: '16px',
            },
        }}
        contentLabel="Example Modal"
        >
            <div className='flex items-center justify-between pl-4 mb-4'>
                <h1 className='text-red-700 text-4xl font-bold'>Arcane - Season 2</h1>
                <button onClick={closeModal} className='p-2 text-white bg-red-700 font-bold text-md rounded-lg'>Close</button>
            </div>
            <iframe width="640" height="390" src="https://www.youtube.com/embed/JpQOtc-YgUY" title="Arcane: Season 2 | &quot;Come Play&quot; | Series Trailer | Netflix" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Modal>
    </div>
    
  )
}

export default DetailBanner