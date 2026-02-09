import React from 'react'
import rasm from "../assets/arvoh.png";
const Sashka = () => {
    return (
        <div className="max-w-[1330px]  mx-auto px-6 py-10">
            <h1 className="text-3xl font-bold mb-6">
                Заявка на автокредит
            </h1>

            <div className="flex gap-8">

                <div className="flex-1 bg-gray-100 rounded-2xl p-6">

                    <div className="flex gap-4 mb-8">
                        <select defaultValue="Pick a color" className="select">
                            <option disabled={true}>Pick a color</option>
                            <option>Crimson</option>
                            <option>Amber</option>
                            <option>Velvet</option>
                        </select>
                        <select defaultValue="Pick a color" className="select">
                            <option disabled={true}>Pick a color</option>
                            <option>Crimson</option>
                            <option>Amber</option>
                            <option>Velvet</option>
                        </select>
                        <select defaultValue="Pick a color" className="select">
                            <option disabled={true}>Pick a color</option>
                            <option>Crimson</option>
                            <option>Amber</option>
                            <option>Velvet</option>
                        </select>
                    </div>

                    <div className="flex justify-center mb-8">
                        <div className="w-[420px] h-[180px] bg-white rounded-xl shadow flex items-center justify-center">
                            <img
                                src={rasm}
                                alt="car"
                                className="max-w-full max-h-full object-contain"
                            />
                        </div>
                    </div>


                    <div className="mb-6">
                        <div className="flex justify-between mb-2">
                            <p className="text-sm text-gray-600">
                                Сумма кредита, руб
                            </p>
                            <p className="font-semibold">0</p>
                        </div>
                        <input type="range" className="w-full accent-red-600" />
                    </div>


                    <div className="mb-6">
                        <div className="flex justify-between mb-2">
                            <p className="text-sm text-gray-600">
                                Срок кредита, мес.
                            </p>
                            <p className="font-semibold">6 мес.</p>
                        </div>
                        <input type="range" className="w-full accent-red-600" />
                    </div>


                    <div>
                        <p className="text-sm text-gray-600 mb-2">
                            Первоначальный взнос, руб
                        </p>
                        <input
                            type="number"
                            placeholder="0"
                            className="w-48 p-3 border accent-red-600 focus:border-red-600 rounded-lg bg-white"
                        />
                    </div>
                </div>


                <div className="w-[360px] bg-gray-100 rounded-2xl p-6">
                    <h2 className="text-lg font-bold mb-1">
                        Получить выгоду
                    </h2>

                    <p className="text-red-600 text-2xl font-bold mb-6">
                        300 000 ₽
                    </p>

                    <input
                        type="text"
                        placeholder="Ваше имя"
                        className="w-full p-3 border rounded-lg mb-3 bg-white"
                    />

                    <input
                        type="text"
                        placeholder="Ваш телефон"
                        className="w-full p-3 border rounded-lg mb-5 bg-white"
                    />

                    <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition">
                        ПОЛУЧИТЬ ПРЕДЛОЖЕНИЕ
                    </button>

                    <p className="text-[11px] text-gray-400 mt-4 leading-snug">
                        Нажимая кнопку, вы даете согласие на обработку персональных данных
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Sashka
