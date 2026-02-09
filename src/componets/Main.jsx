import React, { useState, useEffect } from 'react'
import car1 from "../assets/car1.png";
import car2 from "../assets/car2.png";
import car3 from "../assets/car3.png";
import { FcPrevious } from "react-icons/fc";

import kia from "../assets/Frame 16.png";
import Brilliance from "../assets/Rectangle 281.png";
import Citroen from "../assets/Rectangle 282.png";
import Ford from "../assets/Rectangle 283.png";
import Haima from "../assets/Rectangle 284.png";
import Lifan from "../assets/Rectangle 285.png";
import Peugeot from "../assets/Frame 18.png";
import UAZ from "../assets/Rectangle 287.png";

import { FaRegHeart } from "react-icons/fa";
import { HiOutlineScale } from "react-icons/hi";
import { BsGift } from "react-icons/bs";
import { MdSecurity } from "react-icons/md";
import { GiCarWheel } from "react-icons/gi";


import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

import './styles.css';

import { FreeMode, Pagination } from 'swiper/modules';
import mansecData from '../data/mansecData.json';

import musht from "../assets/musht.png";
import qiz from "../assets/qiz.png";
import Yordam from './Yordam';
import Sashka from './Sashka';


const slides = [
    {
        badge: "Осталось всего 10 авто!",
        title: "Грандиозная распродажа тестового парка!",
        subtitle: "Узнай свою цену!",
        image: car1,
    },
    {
        badge: "Скидка до 30%",
        title: "Лучшие предложения месяца",
        subtitle: "Только сегодня",
        image: car2,
    },
    {
        badge: "Хит продаж",
        title: "Автомобили в наличии",
        subtitle: "Успей купить",
        image: car3,
    },
];


const Main = () => {
    const [current, setCurrent] = useState(0);

    const prev = () => {
        setCurrent(current === 0 ? slides.length - 1 : current - 1);
    };

    const next = () => {
        setCurrent(current === slides.length - 1 ? 0 : current + 1);
    };

    const [drive, setDrive] = useState([]);

    const AllCars = async () => {
        try {
            const res = await fetch("https://dummyjson.com/products");
            const req = await res.json();
            setDrive(req.products || []);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        AllCars();
    }, []);

    return (
        <div>
            <main>
                <section>
                    <div className="relative mx-auto overflow-hidden rounded-2xl mt-[40px]  max-w-[85%] h-[500px]">

                        <img
                            src={slides[current].image}
                            alt="Car"
                            className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

                        <div className="absolute top-1/2 left-20 -translate-y-1/2 text-white max-w-xl">
                            <span className="inline-block bg-red-600 px-4 py-1 rounded-full text-sm mb-4">
                                {slides[current].badge}
                            </span>

                            <h1 className="text-4xl font-bold leading-tight mb-4">
                                {slides[current].title}
                            </h1>

                            <p className="text-lg opacity-90">
                                {slides[current].subtitle}
                            </p>
                        </div>

                        <div className="flex justify-baseline items-center">
                            <button
                                onClick={prev}
                                className="w-9 h-9 flex justify-center items-center absolute left-6 top-1/2 text-center  text-white text-4xl bg-black/50 hover:bg-black/70 transition p-2 rounded-lg cursor-pointer"
                            >
                                <FcPrevious />
                            </button>

                            <button
                                onClick={next}
                                className="w-9 h-9 flex justify-center items-center absolute right-6 top-1/2 text-center  text-white text-4xl bg-black/50 hover:bg-black/70 transition p-2 rounded-lg cursor-pointer"
                            >
                                <FcPrevious className="rotate-180" />
                            </button>
                        </div>

                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                            {slides.map((_, i) => (
                                <span
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    className={`w-3 h-3 rounded-full cursor-pointer ${current === i ? "bg-red-500" : "bg-gray-300"
                                        }`}
                                ></span>
                            ))}
                        </div>

                    </div>
                </section>
                <section>
                    <div className="mt-20">
                        <div className="container mx-auto w-[85%]">
                            <div className=" h-[370px] bg-gray-300 rounded-3xl py-[30px] px-[30px] mt-9 mx-auto flex justify-between">
                                <div className="left  flex items-center gap-[50px]">
                                    <ul>
                                        <li className="flex items-center gap-4">
                                            <img className="w-[38px] h-[38px]" src={kia} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Kia
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Brilliance} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Brilliance
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Citroen} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Citroen
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Ford} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Ford
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Haima} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Haima
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Lifan} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Lifan
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Peugeot} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Peugeot
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={UAZ} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                UAZ
                                            </a>
                                        </li>
                                    </ul>
                                    <ul>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={kia} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Kia
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Brilliance} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Brilliance
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Citroen} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Citroen
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Ford} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Ford
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Haima} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Haima
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Lifan} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Lifan
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Peugeot} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Peugeot
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={UAZ} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                UAZ
                                            </a>
                                        </li>
                                    </ul>
                                    <ul>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={kia} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Kia
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Brilliance} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Brilliance
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Citroen} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Citroen
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Ford} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Ford
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Haima} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Haima
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Lifan} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Lifan
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Peugeot} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Peugeot
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={UAZ} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                UAZ
                                            </a>
                                        </li>
                                    </ul>
                                    <ul>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={kia} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Kia
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Brilliance} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Brilliance
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Citroen} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Citroen
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Ford} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Ford
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Haima} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Haima
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Lifan} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Lifan
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Peugeot} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Peugeot
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={UAZ} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                UAZ
                                            </a>
                                        </li>
                                    </ul>
                                    <ul>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={kia} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Kia
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Brilliance} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Brilliance
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Citroen} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Citroen
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Ford} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Ford
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Haima} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Haima
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Lifan} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Lifan
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={Peugeot} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                Peugeot
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-4">
                                            <img className="w-38px h-38px" src={UAZ} alt="" />
                                            <a className=" text-[#262626] text-[14px]" href="">
                                                UAZ
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="right mr-[100px]">
                                    <h1 className="font-bold text-[24px] ">Быстрый подбор авто</h1>

                                    <ul className="timeline w-full py-8">
                                        <li>
                                            <div className="timeline-start">Цена</div>
                                            <div className="timeline-middle">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="blue"
                                                    className="h-5 w-5"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="timeline-end font-light textarea-sm   timeline-box bg-gray-300 border-none">
                                                500т
                                            </div>
                                            <hr />
                                        </li>
                                        <li>
                                            <hr />
                                            <div className="timeline-start"></div>
                                            <div className="timeline-middle">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    className="h-5 w-5"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="timeline-end font-light textarea-sm   timeline-box bg-gray-300 border-none">1,1m</div>
                                            <hr />
                                        </li>
                                        <li>
                                            <hr />
                                            <div className="timeline-start"></div>
                                            <div className="timeline-middle">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    className="h-5 w-5"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="timeline-end font-light textarea-sm  timeline-box bg-gray-300 border-none">2m</div>
                                            <hr />
                                        </li>
                                        <li>
                                            <hr />
                                            <div className="timeline-start"></div>
                                            <div className="timeline-middle">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    className="h-5 w-5"
                                                >
                                                    <path

                                                        fillRule="evenodd"
                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="timeline-end w-auto font-light textarea-sm  timeline-box bg-gray-300 border-none">2,2m</div>
                                            <hr />
                                        </li>
                                        <li>
                                            <hr />
                                            <div className="timeline-start"></div>
                                            <div className="timeline-middle">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    className="h-5 w-5"
                                                >
                                                    <path

                                                        fillRule="evenodd"
                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="timeline-end w-auto font-light textarea-sm  timeline-box bg-gray-300 border-none">2,5m</div>
                                            <hr />
                                        </li>
                                        <li>
                                            <hr />
                                            <div className="timeline-start"></div>
                                            <div className="timeline-middle">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    className="h-5 w-5"
                                                >
                                                    <path

                                                        fillRule="evenodd"
                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="timeline-end w-auto font-light textarea-sm  timeline-box bg-gray-300 border-none">3m</div>
                                            <hr />
                                        </li>
                                    </ul>
                                    <div className="flex items-center gap-4">
                                        <select className="w-[180px] h-[45px] px-[10px] bg-white rounded-[7px]" name="" id="">
                                            <option value="">Тип кузова</option>
                                        </select>

                                        <select className="w-[180px] h-[45px] px-[10px] bg-white rounded-[7px]" name="" id="">
                                            <option value="">Тип кузова</option>
                                        </select>
                                    </div>

                                    <button className="w-[377px] rounded-[7px] text-white h-[45px] bg-[#CA0100] mt-[10px] font-bold">Показать 73</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="mt-[100px]">
                        <div className="container mx-auto w-[85%]">
                            <h1 className="text-center font-bold text-[45px] mb-10">
                                Автомобили в наличии с ПТС
                            </h1>
                            <div className="flex flex-wrap justify-center gap-10 
                h-[84vh] w-[1300px] mx-auto overflow-y-auto overflow-x-hidden 
                scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">


                                <div className="flex items-center justify-center flex-wrap gap-10 overflow-scroll shadow-b-xl">
                                    {drive.map((e) => (
                                        <div
                                            key={e.id}
                                            className="w-[300px] h-[700px]  bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
                                        >
                                            <div className="relative bg-[#f5f6f7] ">
                                                <img
                                                    src={e.thumbnail}
                                                    alt={e.title || `${e.brand}`}
                                                    className="w-full h-[240px] object-contain"
                                                />

                                                {e.discountPercentage != null && (
                                                    <span className="absolute top-4 left-4 bg-red-600 text-white text-xs px-3 py-1 rounded-md font-semibold">
                                                        -{e.discountPercentage}%
                                                    </span>
                                                )}

                                                <div className="absolute top-4 right-4 flex gap-2">
                                                    <button
                                                        className="bg-white p-2 rounded-full shadow 
                   transition-all duration-300 
                   hover:bg-red-50 hover:scale-110 group"
                                                    >
                                                        <FaRegHeart
                                                            className="text-gray-600 text-lg 
                     transition-colors duration-300 
                     group-hover:text-red-600"
                                                        />
                                                    </button>

                                                    <button
                                                        className="bg-white p-2 rounded-full shadow 
                   transition-all duration-300 
                   hover:bg-red-50 hover:scale-110 group"
                                                    >
                                                        <HiOutlineScale
                                                            className="text-gray-600 text-lg 
                     transition-colors duration-300 
                     group-hover:text-red-600"
                                                        />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="p-5">
                                                <h2 className="text-[22px] font-bold leading-tight mb-1">
                                                    {e.brand} {e.title}
                                                </h2>

                                                <p className="text-sm text-gray-500 mb-4">
                                                    {e.category} · {e.brand}
                                                </p>

                                                <div className="flex flex-col gap-2 mb-4 text-sm">
                                                    <div className="flex items-center gap-2">
                                                        <BsGift className="text-red-600" />
                                                        <span>Accessories in gift</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <MdSecurity className="text-red-600" />
                                                        <span>Insurance in gift</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <GiCarWheel className="text-red-600" />
                                                        <span>Tires set in gift</span>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-4 gap-2 text-xs text-gray-600 mb-4">
                                                    <div className="bg-gray-100 rounded-lg p-2 text-center">
                                                        {e.stock} stock
                                                    </div>
                                                    <div className="bg-gray-100 rounded-lg p-2 text-center">
                                                        {e.rating} rating
                                                    </div>
                                                    <div className="bg-gray-100 rounded-lg p-2 text-center">
                                                        {e.category}
                                                    </div>
                                                    <div className="bg-gray-100 rounded-lg p-2 text-center">
                                                        {e.brand}
                                                    </div>
                                                </div>

                                                <div className="flex justify-between items-end mb-1">
                                                    <p className="text-2xl font-bold">
                                                        {e.price.toLocaleString()} $
                                                    </p>
                                                    <span className="text-sm text-gray-500">
                                                        Credit from {Math.max(1, Math.round(e.price * 0.1)).toLocaleString()} $/mo
                                                    </span>
                                                </div>

                                                <p className="text-sm text-gray-400 mb-4">
                                                    Online credit available
                                                </p>

                                                <div className="flex rounded-xl overflow-hidden shadow-md">
                                                    <button
                                                        className="flex-1 bg-red-600 text-white py-3 font-semibold 
                   transition-all duration-300
                   hover:bg-red-700 hover:shadow-lg"
                                                    >
                                                        Reserve online
                                                    </button>

                                                    <button
                                                        className="flex-1 bg-gray-900 text-white py-3 font-semibold 
                   transition-all duration-300
                   hover:bg-red-600 hover:shadow-lg"
                                                    >
                                                        Buy
                                                    </button>

                                                    <button
                                                        className="flex-1 bg-gray-500 text-white py-3 font-semibold 
                   transition-all duration-300
                   hover:bg-red-600 hover:shadow-lg"
                                                    >
                                                        Details
                                                    </button>
                                                </div>
                                            </div>
                                        </div>


                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center justify-center mt-10 mb-10">
                                <button className="w-[312px] h-[65px] bg-[#CA0100] text-[16px] font-bold text-white mt-6 rounded-[7px]">Показать еще</button>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="mansec-container">
                        <Swiper
                            slidesPerView={3}
                            spaceBetween={30}
                            freeMode={true}
                            pagination={{
                                clickable: true,
                            }}
                            modules={[FreeMode, Pagination]}
                            className="mySwiper"
                            breakpoints={{
                                0: {
                                    slidesPerView: 1,
                                    spaceBetween: 20,
                                },
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                            }}
                        >
                            {mansecData.map((item) => (
                                <SwiperSlide key={item.id}>
                                    <div className="mansec-slide">
                                        <img
                                            src={new URL(`../assets/${item.image}`, import.meta.url).href}
                                            alt={item.title}
                                            className="mansec-image h-[250px]"
                                        />
                                        <div className="mansec-content">
                                            <h3 className="mansec-title">{item.title}</h3>
                                            <p className="mansec-description">{item.description}</p>
                                            <button className="mansec-button">{item.buttonText}</button>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>
                <section className="py-10">
                    <div className='w-[85%] mx-auto
  rounded-2xl
  pr-6
  text-white
  bg-gradient-to-r
  from-[#8b0000]
  via-[#2a0000]
  to-[#0f0f0f]
  shadow-[0_0_40px_rgba(255,0,0,0.15)] flex justify-between items-center'>
                        <img src={musht} alt="Musht" className="w-[474px] h-auto" />
                        <div className='flex justify-center items-center flex-col gap-4'>
                            <div className='text-start'>
                                <h1 className="text-3xl font-bold text-center mt-4">Перебьем предложения от конкурентов!</h1>
                                <p>Скидк <span className='text-red-600 font-bold'> от 10 до 25% </span> на стоимость автомобиля </p>
                            </div>
                            <div className='flex justify-between items-center gap-4'>
                                <input type="text" placeholder="Type here" className="input  text-black w-[400px]" />
                                <button className="btn btn-wide p-2 bg-red-600 border-none shadow-none text-white font-medium">Получить предложение</button>
                            </div>
                            <div>
                                <p className='text-gray-600 text-[14px]'>Нажимая кнопку “Отправить” Вы даете согласие на обработку своих персональных данных</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className='max-w-[85%] mx-auto'>
                        <h1 className='text-5xl'>Спецпредложения</h1>
                        <div>
                            <div className='flex justify-center items-center gap-10 py-10'>
                                <div className="card bg-base-100 w-full shadow-sm rounded-2xl overflow-hidden">
                                    <figure className="relative h-48">
                                        <img
                                            src={qiz}
                                            alt="Car"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-gray-100/95 to-transparent"></div>
                                        <div className="absolute inset-0 p-6 flex flex-col justify-between">
                                            <div>
                                                <h2 className="text-gray-800 text-xl font-semibold mb-1">
                                                    Первый автомобиль
                                                </h2>
                                                <p className="text-gray-600 text-sm">
                                                    1,9% по льготной ставке
                                                </p>
                                            </div>
                                            <button className="btn btn-ghost bg-white/80 hover:bg-white text-gray-700 w-fit rounded-lg normal-case font-normal">
                                                Узнать больше
                                            </button>
                                        </div>
                                    </figure>
                                </div>
                                <div className="card bg-base-100 w-full shadow-sm rounded-2xl overflow-hidden">
                                    <figure className="relative h-48">
                                        <img
                                            src={qiz}
                                            alt="Car"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-gray-100/95 to-transparent"></div>
                                        <div className="absolute inset-0 p-6 flex flex-col justify-between">
                                            <div>
                                                <h2 className="text-gray-800 text-xl font-semibold mb-1">
                                                    Первый автомобиль
                                                </h2>
                                                <p className="text-gray-600 text-sm">
                                                    1,9% по льготной ставке
                                                </p>
                                            </div>
                                            <button className="btn btn-ghost bg-white/80 hover:bg-white text-gray-700 w-fit rounded-lg normal-case font-normal">
                                                Узнать больше
                                            </button>
                                        </div>
                                    </figure>
                                </div>
                                <div className="card bg-base-100 w-full shadow-sm rounded-2xl overflow-hidden">
                                    <figure className="relative h-48">
                                        <img
                                            src={qiz}
                                            alt="Car"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-gray-100/95 to-transparent"></div>
                                        <div className="absolute inset-0 p-6 flex flex-col justify-between">
                                            <div>
                                                <h2 className="text-gray-800 text-xl font-semibold mb-1">
                                                    Первый автомобиль
                                                </h2>
                                                <p className="text-gray-600 text-sm">
                                                    1,9% по льготной ставке
                                                </p>
                                            </div>
                                            <button className="btn btn-ghost bg-white/80 hover:bg-white text-gray-700 w-fit rounded-lg normal-case font-normal">
                                                Узнать больше
                                            </button>
                                        </div>
                                    </figure>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <Sashka/>
                </section>
                <section>
                    <Yordam />
                </section>
                <section className='max-w-[85%] mx-auto '>
                    <div className='flex justify-center items-center gap-10'>
                        <div className="card  shadow-sm w-[400px]">
                            <figure className="">
                                <img
                                    src={car1}
                                    alt="Shoes"
                                    className="rounded-xl" />
                            </figure>
                            <div className="card-body items-center text-stq">
                                <h2 className="card-title">Сергей Васильев</h2>
                                <p>«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...</p>
                                <div className="card-actions flex justify-end ml-60 bg-amber-50">
                                    <button className="btn btn-soft">Buy Now</button>
                                </div>
                            </div>
                        </div>
                        <div className="card  shadow-sm w-[400px]">
                            <figure className="">
                                <img
                                    src={car1}
                                    alt="Shoes"
                                    className="rounded-xl" />
                            </figure>
                            <div className="card-body items-center text-stq">
                                <h2 className="card-title">Сергей Васильев</h2>
                                <p>«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...</p>
                                <div className="card-actions flex justify-end ml-60 bg-amber-50">
                                    <button className="btn btn-soft">Buy Now</button>
                                </div>
                            </div>
                        </div>
                        <div className="card  shadow-sm w-[400px]">
                            <figure className="">
                                <img
                                    src={car1}
                                    alt="Shoes"
                                    className="rounded-xl" />
                            </figure>
                            <div className="card-body items-center text-stq">
                                <h2 className="card-title">Сергей Васильев</h2>
                                <p>«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...</p>
                                <div className="card-actions flex justify-end ml-60 bg-amber-50">
                                    <button className="btn btn-soft">Buy Now</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className='text-center py-20 max-w-[85%] mx-auto flex justify-center items-center flex-col gap-10'>
                        <div className='flex justify-center items-center gap-6 flex-col'>
                            <h1 className='font-bold text-5xl'>О компании</h1>
                            <p>Мы располагаем огромной торговой площадкой более 5000 квадратных метров, у нас в наличии не менее 200 <br /> автомобилей как отечественного, так и иностранного производства. В штате автосалона «Альтера» работают настоящие <br /> профессионалы, которые знают особенности каждого конкретного автомобиля.</p>
                        </div>
                        <img className='w-[924px] rounded-2xl' src="https://i.pinimg.com/1200x/9f/61/0a/9f610aa00dad6028a7eaf5b232f8d781.jpg" alt="" />
                    </div>
                </section>
                <section className='pb-10 max-w-[85%] mx-auto'>
                    <div className='flex justify-start items-center gap-6 ml-20 '>
                        <h1 className='text-5xl text-center py-6'>Блог</h1>
                        <button className=' btn btn-soft p-2 bg-red-600 text-white  rounded-2xl'>Все статьи</button>
                    </div>
                    <div className="mansec-container">
                        <Swiper
                            slidesPerView={3}
                            spaceBetween={30}
                            freeMode={true}
                            pagination={{
                                clickable: true,
                            }}
                            modules={[FreeMode, Pagination]}
                            className="mySwiper"
                            breakpoints={{
                                0: {
                                    slidesPerView: 1,
                                    spaceBetween: 20,
                                },
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                            }}
                        >
                            {mansecData.map((item) => (
                                <SwiperSlide key={item.id}>
                                    <div className="mansec-slide rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                                        <img
                                            src={new URL(`../assets/${item.image}`, import.meta.url).href}
                                            alt={item.title}
                                            className="mansec-image h-[250px]"
                                        />
                                        <div className="mansec-content">
                                            <h3 className="mansec-title">{item.title}</h3>
                                            <p className="mansec-description">{item.description}</p>
                                            <button className="mansec-button">{item.buttonText}</button>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>
                <section className='max-w-[85%] mx-auto py-10 text-start'>
                    <div className='flex justify-start items-center gap-10 ml-10'>
                        <p className='text-xl font-semibold hover:text-red-600 hover:border-b-2 border-red-600 p-2'>Автосалон</p>
                        <p className='text-xl font-semibold hover:text-red-600 hover:border-b-2 border-red-600 p-2'>Трейд-ин</p>
                        <p className='text-xl font-semibold hover:text-red-600 hover:border-b-2 border-red-600 p-2'>Покупка</p>
                    </div>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse pulvinar auctor tellus, id volutpat dui dictum vitae. Sed ac mauris nisi. Maecenas quis sollicitudin dolor, eget molestie dolor. Vivamus sed magna euismod, iaculis eros vitae, vehicula justo. Ut id consequat risus, vitae accumsan ligula. Proin egestas odio sit amet laoreet vulputate. Suspendisse vitae vestibulum quam. Vivamus lectus justo, bibendum at laoreet vel, rhoncus nec sem. Phasellus at mollis magna, in bibendum massa. Praesent malesuada sit amet nibh ut vestibulum. Interdum et malesuada fames ac ante ipsum primis in faucibus. Nulla iaculis a orci sit amet iaculis. Nulla in magna posuere nunc pharetra faucibus. Phasellus id enim libero.</p>
                </section>
                <section className='max-w-[97%] mx-auto mt-10'>
                    <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-xl border border-white/10">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6448655.513166878!2d122.36692970701188!3d37.88935172036049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x356263108b3d1c3b%3A0x86416151fc4a3997!2z0JrQvtGA0LXRjw!5e0!3m2!1sru!2s!4v1770590489818!5m2!1sru!2s"
                            className="w-full h-full border-0 "
                            loading="lazy "
                        />
                    </div>


                </section>
            </main>
        </div>
    )
}

export default Main
