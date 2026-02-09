import React from 'react'
import { CiClock2 } from "react-icons/ci";
import { TbAccessible } from "react-icons/tb";
import { FaWhatsapp } from "react-icons/fa";
import img from "../assets/Group 1781.png";
import titleimg from "../assets/Group 673.png";
import { HiOutlineMenu } from "react-icons/hi";
import phoneIcon from "../assets/Group.png";

const Header = () => {
    return (
        <div className=''>
            <nav className='bg-[#EFF0F0] text-[#737373]'>
                <div className='max-w-7xl mx-auto'>
                    <div className='flex justify-center items-center mx-auto'>
                        <ul className='flex justify-center items-center gap-20'>
                            <li className='flex justify-center items-center gap-2'>
                                <CiClock2 />
                                <p><a href="">Россия, Москва, 38КМ МКАД, 6Бс1</a></p>
                            </li>
                            <li className='flex justify-center items-center gap-2'>
                                <TbAccessible />
                                <p><a href="">Время работы: c 08:00 до 21:00</a></p>
                            </li>
                            <li className='flex justify-center items-center gap-2'>
                                <FaWhatsapp />
                                <p><a href="">Whatsapp</a></p>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            <header className='max-w-[95%] mx-auto'>
                <nav>
                    <div className="container mx-auto w-[90%]">
                        <div className="flex items-center justify-between py-4">
                            <div className="flex items-center gap-4">
                                <button className="md:hidden p-2 rounded-md text-2xl text-gray-700">
                                    <HiOutlineMenu />
                                </button>

                                <div className="flex items-center gap-3">
                                    <img src={img} alt="logo" className="w- 5" />
                                    <img src={titleimg} alt="title" className="w-50  hidden sm:block" />
                                </div>

                                <div className="hidden lg:flex items-center ml-4">
                                    <span className="bg-[#CA0100] text-white rounded-full px-2 py-1 text-xs font-semibold mr-2">10 лет</span>
                                    <div className="text-sm">
                                        <div className="text-black font-medium">превосходим</div>
                                        <div className="text-gray-600">ваши ожидания</div>
                                    </div>
                                </div>
                            </div>

                            <nav className="hidden md:flex items-center gap-6">
                                <a className="text-gray-800 hover:text-[#CA0100]" href="#">Подбор авто</a>
                                <a className="text-gray-800 hover:text-[#CA0100]" href="#">О компании</a>
                                <a className="text-gray-800 hover:text-[#CA0100]" href="#">Техцентр</a>
                                <a className="text-gray-800 hover:text-[#CA0100]" href="#">Отзывы</a>
                                <a className="text-gray-800 hover:text-[#CA0100]" href="#">Контакты</a>
                            </nav>

                            <div className="flex items-center gap-4">
                                <div className="hidden sm:flex flex-col text-right">
                                    <div className="flex items-center gap-2 justify-end">
                                        <img src={phoneIcon} alt="phone" className="h-6 w-6" />
                                        <a href="tel:+78005519431" className="text-gray-900 font-semibold">+7 (800) 551-94-31</a>
                                    </div>
                                    <a href="tel:+74952921867" className="text-gray-600 text-sm">+7 (495) 292-18-67</a>
                                </div>

                                <button className="bg-[#CA0100] text-white px-5 py-3 rounded-[8px] font-semibold">ОБРАТНЫЙ ЗВОНОК</button>
                            </div>
                        </div>
                    </div>
                </nav>
                <nav>
                    <div className='py-2'>
                        <div className="container mx-auto w-[90%]">
                            <div className="wrapper">
                                <ul className='flex justify-between items-center'>
                                    <li className='font-bold text-[16px]'>
                                        <select defaultValue="Pick a font" className="select select-ghost">
                                            <option disabled={true}>Каталог авто</option>
                                            <option>Каталог авто</option>
                                            <option>Каталог авто</option>
                                            <option>Каталог авто</option>
                                        </select>
                                    </li>
                                    <li className='font-bold text-[16px]'>
                                        <select defaultValue="Pick a font" className="select select-ghost">
                                            <option disabled={true}>Авто с пробегом</option>
                                            <option>Авто с пробегом</option>
                                            <option>Авто с пробегом</option>
                                            <option>Авто с пробегом</option>
                                        </select>
                                    </li>
                                    <li className='font-bold text-[16px]'>
                                        <select defaultValue="Pick a font" className="select select-ghost">
                                            <option disabled={true}>Кредит и рассрочка</option>
                                            <option>Кредит и рассрочка</option>
                                            <option>Кредит и рассрочка</option>
                                            <option>Кредит и рассрочка</option>
                                        </select>
                                    </li>
                                    <li className='font-bold text-[16px]'>
                                        <select defaultValue="Pick a font" className="select select-ghost">
                                            <option disabled={true}>Спецпредложения</option>
                                            <option>Спецпредложения</option>
                                            <option>Спецпредложения</option>
                                            <option>Спецпредложения</option>
                                        </select>
                                    </li>
                                    <li className='text-[16px] font-bold'>
                                        <p>Такси в кредит</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default Header
