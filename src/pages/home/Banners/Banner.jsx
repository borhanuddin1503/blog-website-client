import React from 'react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import Banner_1 from './Banner_1';
import Banner_2 from './Banner_2';
import Banner_3 from './Banner_3';

const Banner = () => {
    return (
        <div>
            <Swiper
                // install Swiper modules
                modules={[Navigation, Pagination, Scrollbar, A11y , Autoplay]}
                spaceBetween={50}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                autoplay={{
                    delay: 2000,     
                    disableOnInteraction: false
                }}
            >
                <SwiperSlide><Banner_1></Banner_1></SwiperSlide>
                <SwiperSlide><Banner_2></Banner_2></SwiperSlide>
                <SwiperSlide><Banner_3></Banner_3></SwiperSlide>
            </Swiper>
        </div>
    );
};

export default Banner;