

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Autoplay, Pagination } from 'swiper/modules';

export default function App() {


    const image = [
        { "url": "https://images.pexels.com/photos/2584269/pexels-photo-2584269.jpeg" },
        { "url": "https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg" },
        { "url": "https://images.pexels.com/photos/2752045/pexels-photo-2752045.jpeg" },
        { "url": "https://images.pexels.com/photos/1485031/pexels-photo-1485031.jpeg" },
        { "url": "https://images.pexels.com/photos/1631181/pexels-photo-1631181.jpeg" },
        { "url": "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg" },
        { "url": "https://images.pexels.com/photos/2010812/pexels-photo-2010812.jpeg" },
        { "url": "https://images.pexels.com/photos/2233703/pexels-photo-2233703.jpeg" },
        { "url": "https://images.pexels.com/photos/2065195/pexels-photo-2065195.jpeg" },
        { "url": "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg" },
        { "url": "https://images.pexels.com/photos/3363204/pexels-photo-3363204.jpeg" },
        { "url": "https://images.pexels.com/photos/983497/pexels-photo-983497.jpeg" },
        { "url": "https://images.pexels.com/photos/3672825/pexels-photo-3672825.jpeg" },
        { "url": "https://images.pexels.com/photos/36029/aroni-arsa-children-little.jpg" },
        { "url": "https://images.pexels.com/photos/2738792/pexels-photo-2738792.jpeg" },
        { "url": "https://images.pexels.com/photos/2866077/pexels-photo-2866077.jpeg" },
        { "url": "https://images.pexels.com/photos/2010925/pexels-photo-2010925.jpeg" },
        { "url": "https://images.pexels.com/photos/3054973/pexels-photo-3054973.jpeg" },
        { "url": "https://images.pexels.com/photos/2693849/pexels-photo-2693849.jpeg" },
        { "url": "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg" },
        { "url": "https://images.pexels.com/photos/28570315/pexels-photo-28570315.jpeg" },
        { "url": "https://images.pexels.com/photos/12915247/pexels-photo-12915247.jpeg" },
        { "url": "https://images.pexels.com/photos/1619709/pexels-photo-1619709.jpeg" },
        { "url": "https://images.pexels.com/photos/6311314/pexels-photo-6311314.jpeg" },
        { "url": "https://images.pexels.com/photos/2671517/pexels-photo-2671517.jpeg" },
        { "url": "https://images.pexels.com/photos/1375849/pexels-photo-1375849.jpeg" },
        { "url": "https://images.pexels.com/photos/2825577/pexels-photo-2825577.jpeg" },
        { "url": "https://images.pexels.com/photos/7100302/pexels-photo-7100302.jpeg" },
        { "url": "https://images.pexels.com/photos/27987914/pexels-photo-27987914.jpeg" },
        { "url": "https://images.pexels.com/photos/19248045/pexels-photo-19248045.jpeg" }
    ]


    console.log("image", image)
    return (
        <>


            <div className="relative flex flex-col items-center text-center mb-12">
                <h2 className="text-4xl sm:text-5xl font-bold text-gray-100 absolute -top-4 sm:-top-6 z-0 select-none pointer-events-none italic font-ks">
                    Instagram Gallery
                </h2>
                <h2 className="text-l sm:text-2xl md:text-2xl font-semibold text-red-500 relative z-10 font-dm ">
                    @mahek_70
                </h2>
                <h2 className="text-l sm:text-2xl md:text-2xl font-semibold text-gray-900 relative z-10 font-dm">
                    From Instagram
                </h2>
            </div>
            <Swiper
                slidesPerView={6}
                spaceBetween={10}
                loop={true}
                pagination={{
                    clickable: true,
                }}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                modules={[Autoplay, Pagination]}
                className="mySwiper"
            >
                {image && image.map((item, index) => (
                    <SwiperSlide key={index}>
                        <img
                            src={item.url}
                            alt={`img-${index}`}
                            className="w-full h-[200px] object-cover rounded"
                        />
                    </SwiperSlide>
                ))}

            </Swiper>
        </>
    );
}
