import React from 'react'
import './Succsuss.css'
import story1 from '../../assets/images/story1.jpeg'
import story2 from '../../assets/images/story2.jpeg'
import story3 from '../../assets/images/story3.jpeg'
import story4 from '../../assets/images/story4.jpeg'
import story5 from '../../assets/images/story5.jpeg'
import story6 from '../../assets/images/story6.jpeg'
import story7 from '../../assets/images/story 7.jpeg'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

import { Navigation, Pagination, Scrollbar, A11y , Autoplay} from 'swiper/modules';



const Succsuss = () => {
  return (
    <div className='main'>
      <h2>Million of Million Succsuss Story</h2>

<Swiper className='Slidecontainer'
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={3}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      onSwiper={(swiper) => console.log(swiper)}
      onSlideChange={() => console.log('slide change')}

      effect={'autoplay'}
        
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
        
    >
      <SwiperSlide className='slide'>
        <img  src={story1} alt="" />
         <h3>sweety& jhon</h3>
         <h4>gsgsgdfghdfaegjhvahdfgahdavasvdaghhhdh
          hdahbhasbfhdbfhdbfhdbfhdbfhdbfhdb
         </h4>
      
      </SwiperSlide>
      <SwiperSlide className='slide'>  
        <img src={story2} alt="" />
        <h3>sweety& jhon</h3>
         <h4>gsgsgdfghdfaegjhvahdfgahdavasvdaghhhdh
          hdahbhasbfhdbfhdbfhdbfhdbfhdbfhdb
         </h4>
      
      </SwiperSlide>
      <SwiperSlide className='slide'>
        <img src={story3} alt="" />
        <h3>sweety& jhon</h3>
         <h4>gsgsgdfghdfaegjhvahdfgahdavasvdaghhhdh
          hdahbhasbfhdbfhdbfhdbfhdbfhdbfhdb
         </h4>
      
        </SwiperSlide>
      <SwiperSlide className='slide'> 
        <img src={story4} alt="" />
        <h3>sweety& jhon</h3>
         <h4>gsgsgdfghdfaegjhvahdfgahdavasvdaghhhdh
          hdahbhasbfhdbfhdbfhdbfhdbfhdbfhdb
         </h4>
      
      </SwiperSlide>



      <SwiperSlide className='slide'>
        <img src={story5} alt="" />
        <h3>sweety& jhon</h3>
         <h4>gsgsgdfghdfaegjhvahdfgahdavasvdaghhhdh
          hdahbhasbfhdbfhdbfhdbfhdbfhdbfhdb
         </h4>
      
      </SwiperSlide>
      <SwiperSlide className='slide'>
         <img src={story6} alt="" />
         <h3>sweety& jhon</h3>
         <h4>gsgsgdfghdfaegjhvahdfgahdavasvdaghhhdh
          hdahbhasbfhdbfhdbfhdbfhdbfhdbfhdb
         </h4>
      

      </SwiperSlide>
      <SwiperSlide className='slide'> 
        <img src={story7}alt="" />
        <h3>sweety& jhon</h3>
         <h4>gsgsgdfghdfaegjhvahdfgahdavasvdaghhhdh
          hdahbhasbfhdbfhdbfhdbfhdbfhdbfhdb
         </h4>
      
      </SwiperSlide>
    

    </Swiper>


    </div>
  )
}

export default Succsuss