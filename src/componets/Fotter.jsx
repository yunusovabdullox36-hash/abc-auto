import React from 'react'
import { FaPhoneAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";

const Fotter = () => {
  const columns = [
    [
      {
        brand: "KIA",
        models:
          "Picanto (2020), Sorento 2019, Sorento Prime, Sportage New, Rio 2019, Pro Ceed, Mohave, Rio X-Line, Stinger (2020), Optima NEW, Ceed 2020, Cerato 2020, K900, Ceed SW, Soul, Seltos, XCeed, K5, Rio, Sorento, Mohave, Rio X, Carnival, Picanto, Stinger, Cerato, Ceed",
      },
      {
        brand: "HYUNDAI",
        models:
          "i30, Solaris 2019, Santa Fe 2020, Tucson 2020, H1, Elantra 2019, Sonata",
      },
      {
        brand: "KIA",
        models:
          "Picanto (2020), Sorento 2019, Sorento Prime, Sportage New, Rio 2019, Pro Ceed, Mohave, Rio X-Line, Stinger (2020)",
      },
    ],

    [
      {
        brand: "HYUNDAI",
        models:
          "i30, Solaris 2019, Santa Fe 2020, Tucson 2020, H1, Elantra 2019, Sonata, Solaris, Creta, Tucson N Line, Elantra, Palisade",
      },
      {
        brand: "HYUNDAI",
        models:
          "i30, Solaris 2019, Santa Fe 2020, Tucson 2020, H1, Elantra 2019, Sonata, Solaris, Creta, Tucson N Line, Elantra, Palisade",
      },
      {
        brand: "HYUNDAI",
        models: "i30, Solaris 2019, Santa Fe 2020",
      },
    ],

    [
      {
        brand: "SKODA",
        models:
          "Octavia 2019, Kodiaq 2020, Rapid 2019, Kodiaq Scout, Kodiaq Sportline, Superb New, Superb Combi, Karoq, Rapid, Octavia A8, Kodiaq",
      },
      {
        brand: "KIA",
        models:
          "Picanto (2020), Sorento 2019, Sorento Prime, Sportage New, Rio 2019, Pro Ceed, Mohave, Rio X-Line, Stinger (2020), Optima NEW, Ceed 2020, Cerato 2020, K900, Ceed SW, Soul, Seltos, XCeed, K5, Rio, Sorento, Mohave, Rio X, Carnival, Picanto, Stinger, Cerato, Ceed",
      },
      {
        brand: "HYUNDAI",
        models:
          "i30, Solaris 2019, Santa Fe 2020, Tucson 2020, H1, Elantra 2019, Sonata",
      },
    ],

    [
      {
        brand: "VOLKSWAGEN",
        models:
          "Golf (2020), Polo 2019, Passat 2019, Tiguan 2019, Jetta 2019, Touareg, Teramont (2020), Amarok, Passat, Jetta, Polo, Arteon",
      },
      {
        brand: "HYUNDAI",
        models:
          "i30, Solaris 2019, Santa Fe 2020, Tucson 2020, H1, Elantra 2019, Sonata",
      },
      {
        brand: "KIA",
        models:
          "Picanto (2020), Sorento 2019, Sorento Prime, Sportage New, Rio",
      },
      {
        brand: "АВТО ПОД ТАКСИ",
        models:
          "Hyundai Solaris, Skoda Octavia, Volkswagen Polo, Hyundai Solaris, Skoda Octavia, Volkswagen Polo",
        taxi: true,
      },
    ],
  ];

  return (
    <div>
      <footer>
        <div className="bg-black text-white ">
          <div className="bg-neutral-900 rounded-5xl">
            <div className="max-w-[1330px] mx-auto py-4 flex justify-around text-sm">
              <span>КАТАЛОГ АВТО</span>
              <span>АВТО С ПРОБЕГОМ</span>
              <span>КРЕДИТ И РАССРОЧКА</span>
              <span>СПЕЦПРЕДЛОЖЕНИЯ</span>
              <span>ТАКСИ В КРЕДИТ</span>
            </div>
          </div>
          <div className="bg-neutral-800">
            <div className="max-w-[1330px] mx-auto px-4 py-10 grid grid-cols-4 gap-10 text-sm text-gray-400">


              <div>
                <h4 className="text-white mb-4">КАТАЛОГ АВТО</h4>
                <div className="grid grid-cols-5 gap-10 text-gray-400">
                  {[
                    "Kia", "Hyundai", "Skoda", "Volkswagen", "Toyota",
                    "Changan", "Chery", "Chevrolet", "Ford", "Honda",
                    "Lada", "Mazda", "Nissan", "Renault", "Suzuki"
                    
                  ].map((item) => (
                    <span key={item} className="hover:text-white cursor-pointer flex justify-center items-center gap-10">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-gray-500 mb-4">Карта сайта</h4>
                <div className='grid grid-cols-5 gap-10 text-gray-400'>
                   {[
                    "Kia", "Hyundai", "Skoda", "Volkswagen", "Toyota",
                    "Changan", "Chery", "Chevrolet", "Ford", "Honda",
                    "Lada", "Mazda", "Nissan", "Renault", "Suzuki"
                    
                  ].map((item) => (
                    <span key={item} className="hover:text-white cursor-pointer flex justify-center items-center gap-10">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-white mb-4">КРЕДИТ И РАССРОЧКА</h4>
                <p>Экспресс-кредит</p>
                <p>Семейный автомобиль</p>
                <p>Первый автомобиль</p>
                <p>Рассрочка</p>
              </div>

              <div>
                <h4 className="text-white mb-4">КОНТАКТЫ</h4>

                <p className="text-white flex items-center gap-2">
                  <FaPhoneAlt className="text-red-500" />
                  +7 (800) 551-94-31
                </p>

                <p className="text-white flex items-center gap-2">
                  <FaPhoneAlt className="text-red-500" />
                  +7 (495) 292-18-67
                </p>

                <p className="text-white flex items-center gap-2">
                  <FaClock className="text-red-500" />
                  08:00 – 21:00
                </p>

                <p className="text-white flex items-center gap-2">
                  <FaMapMarkerAlt className="text-red-500" />
                  Москва, ЗМКАД
                </p>

                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Browsers</legend>
                  <select defaultValue="Pick a browser" className="select bg-[#1f1f1f] text-gray-400">
                    <option disabled={true}>Pick a browser</option>
                    <option>Chrome</option>
                    <option>FireFox</option>
                    <option>Safari</option>
                  </select>
                  <span className="label">Optional</span>
                </fieldset>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900">
            <div className="max-w-[1330px] mx-auto text-center py-4 text-xs text-gray-500">
              © 2021 Автосалон «ABC AUTO»
            </div>
          </div>
          <div className="bg-[#0f0f0f] ">
            <div className="max-w-[1330px] mx-auto px-4 py-4 flex justify-between items-center text-xs text-gray-500">
              <div className="flex gap-6">
                <span>© 2021 Автосалон «ABC AUTO». Официальный дилер</span>
                <span className="hover:text-white cursor-pointer">
                  Политика конфиденциальности
                </span>
                <span className="hover:text-white cursor-pointer">
                  Пользовательское соглашение
                </span>
              </div>

              <div className="flex items-center gap-2 bg-[#1f1f1f] text-white px-3 py-1 rounded">
                <span className="font-bold text-red-600">Я</span>
                <span className="font-semibold">5.0</span>
                <span className="text-gray-500">Рейтинг в Яндексе</span>
              </div>
            </div>
          </div>

        </div>
        <div className="bg-[#1f1f1f] py-16 rounded-5xl">
          <div className="w-full max-w-[1330px] mx-auto grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-4 gap-12 text-sm text-gray-400">
            {columns.map((column, colIndex) => (
              <div key={colIndex} className="space-y-8 ">
                {column.map((item, idx) => (
                  <div key={idx} className="group cursor-pointer flex flex-col items-start justify-around gap-10">
                    <h4
                      className={`font-bold mb-3 transition-colors duration-300  
              ${item.taxi ? "" : "text-white"} 
              group-hover:text-yellow-600`}
                    >
                      {item.brand}
                    </h4>

                    <p className="leading-6 transition-colors duration-300 group-hover:text-yellow-600">
                      {item.models}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

      </footer>
    </div>
  )
}

export default Fotter
