import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import eeeee from "../assets/eeeee.png";

const Yordam = () => {
    return (
        <div className='mx-auto'>
            <div className="container max-w-[85%] mx-auto  px-4 py-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Банки-партнеры</h2>
                    <div className="flex gap-2">
                        <button className="swiper-button-prev-custom w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">
                            <span className="text-gray-600">‹</span>
                        </button>
                        <button className="swiper-button-next-custom w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700">
                            <span className="text-white">›</span>
                        </button>
                    </div>
                </div>

                <Swiper
                    modules={[Navigation]}
                    spaceBetween={20}
                    slidesPerView={4}
                    navigation={{
                        prevEl: '.swiper-button-prev-custom',
                        nextEl: '.swiper-button-next-custom',
                    }}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 4 },
                    }}
                >
                    <SwiperSlide>
                        <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center ">
                            <img src={eeeee} alt="Альфа Страхование" className="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                         <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center ">
                            <img src={eeeee} alt="Альфа Страхование" className="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                         <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center ">
                            <img src={eeeee} alt="Альфа Страхование" className="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                         <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center ">
                            <img src={eeeee} alt="Альфа Страхование" className="" />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

            <div className="container mx-auto px-4 py-8 mt-12">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Нам доверяют</h2>
                    <div className="flex gap-2">
                        <button className="swiper-button-prev-reviews w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">
                            <span className="text-gray-600">‹</span>
                        </button>
                        <button className="swiper-button-next-reviews w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700">
                            <span className="text-white">›</span>
                        </button>
                    </div>
                </div>

                <Swiper
                    modules={[Navigation]}
                    spaceBetween={20}
                    slidesPerView={4}
                    navigation={{
                        prevEl: '.swiper-button-prev-reviews',
                        nextEl: '.swiper-button-next-reviews',
                    }}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 4 },
                    }}
                >
                    <SwiperSlide>
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="font-semibold text-gray-800 mb-1">Сайт отзовик</h3>
                            <p className="text-gray-500 text-sm mb-4">Название автосалона</p>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600">Рекомендуют 90%</span>
                                    <div className="flex text-yellow-400">
                                        {'★'.repeat(4)}
                                        <span className="text-gray-300">★</span>
                                    </div>
                                </div>
                                <div className="bg-green-500 text-white px-3 py-1 rounded-md font-semibold">
                                    4.5
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="font-semibold text-gray-800 mb-1">Сайт отзовик</h3>
                            <p className="text-gray-500 text-sm mb-4">Название автосалона</p>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600">Рекомендуют 90%</span>
                                    <div className="flex text-yellow-400">
                                        {'★'.repeat(4)}
                                        <span className="text-gray-300">★</span>
                                    </div>
                                </div>
                                <div className="bg-green-500 text-white px-3 py-1 rounded-md font-semibold">
                                    4.5
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="font-semibold text-gray-800 mb-1">Сайт отзовик</h3>
                            <p className="text-gray-500 text-sm mb-4">Название автосалона</p>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600">Рекомендуют 90%</span>
                                    <div className="flex text-yellow-400">
                                        {'★'.repeat(4)}
                                        <span className="text-gray-300">★</span>
                                    </div>
                                </div>
                                <div className="bg-green-500 text-white px-3 py-1 rounded-md font-semibold">
                                    4.5
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="font-semibold text-gray-800 mb-1">Сайт отзовик</h3>
                            <p className="text-gray-500 text-sm mb-4">Название автосалона</p>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600">Рекомендуют 90%</span>
                                    <div className="flex text-yellow-400">
                                        {'★'.repeat(4)}
                                        <span className="text-gray-300">★</span>
                                    </div>
                                </div>
                                <div className="bg-green-500 text-white px-3 py-1 rounded-md font-semibold">
                                    4.5
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                </Swiper>
            </div>
        </div>
    )
}

export default Yordam
