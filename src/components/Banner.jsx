import BannerTemp from '../assets/BannerTemp.jpg';
import PlayButton from '../assets/PlayButton.png';
import Modal from 'react-modal';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const opts = {
    height: '390',
    width: '640',
    playerVars: {
      // https://developers.google.com/youtube/player_parameters
      autoplay: 1,
    },
  };


const Banner = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    

  return (
    <div className="flex justify-center mt-1 bg-black/60">
        <div className="w-3/4 h-[500px] bg-banner bg-center bg-no-repeat bg-cover relative rounded-2xl">
            <div className="absolute w-full h-full top-0 left-0 bg-black opacity-30 rounded-2xl"/>
            <div className="w-full h-full flex items-center justify-center space-x-[30px] p-4 relative z-20">
                <div className="flex flex-col space-y-5 items-baseline w-[50%]">
                    <p className="text-white bg-red-700 text-xl py-2 px-3 rounded-lg cursor-default absolute top-5">
                        Movie series
                    </p>
                    <div className="flex flex-col space-y-4">
                        <h1 className="text-white text-4xl font-bold">Arcane</h1>
                    </div>
                    <div className="flex flex-col space-y-4 text-white">
                        <p>Khi hai thành phố song sinh Piltover và Zaun ở thế mâu thuẫn gay gắt, hai chị em chiến đấu ở hai bên chiến tuyến cùng các công nghệ ma thuật và những niềm tin trái chiều.
                        </p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="p-4 text-white bg-black font-bold text-md rounded-lg">
                          <Link to='/detailbanner' >Chi tiết</Link>

                          </button>
                        <button className="p-4 text-white bg-red-700 font-bold text-md rounded-lg" onClick={openModal}>Xem Trailer</button>
                    </div>
                </div>
                <div className="w-[50%] flex items-center justify-center">
                    <div className="w-3/4 h-[400px] relative group cursor-pointer" onClick={openModal}>
                        <img src={BannerTemp} alt="BannerTemp" className="w-full h-full object-cover rounnded-xl" />
                        <div className='w-full h-full absolute top-0 left-0 flex items-center justify-center backdrop-blur-sm 
                        opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in'>
                            <img src={PlayButton} alt="PlayButton" className='w-16 h-16 relative z-20' />
                        </div>
                    </div>
                </div>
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

export default Banner