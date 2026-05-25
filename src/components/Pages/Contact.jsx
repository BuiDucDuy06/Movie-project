import React from 'react';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons'; // Biểu tượng dạng solid
import { fab } from '@fortawesome/free-brands-svg-icons'; // Biểu tượng thương hiệu
import { far } from '@fortawesome/free-regular-svg-icons'; // Biểu tượng dạng regular
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

library.add(fas, fab, far);
function Contact() {
  return (
    <div className=" py-5 px-8 text-black bg-white min-h-screen">
      <div className="flex items-center justify-center">
            <h2 className="text-[40px] uppercase font-bold text-red-700 ml-4">
            <FontAwesomeIcon icon="fa-solid fa-film" className='mr-4'/>
              Liên hệ với chúng tôi
              </h2>
        </div>
        <p className='flex items-center justify-center text-xl font-bold mb-4"'>
        <FontAwesomeIcon icon="fa-solid fa-envelope" className='mr-4'/>
          Email: buiduy2203@gmail.com
          </p>
        <p className='flex items-center justify-center text-xl font-bold mb-4"'>
        <FontAwesomeIcon icon="fa-solid fa-phone" className='mr-4'/>
          Phone: +123-456-7890
          </p>
       
    </div>
  );
}

export default Contact;
