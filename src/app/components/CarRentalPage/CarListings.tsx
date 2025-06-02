"use client";

import { useState } from "react";
import Image from "next/image";

export interface CarSpecs {
  seats: string;
  transmission: string;
  fuel: string;
}

export interface Car {
  id: string;
  title: string;
  type: string;
  image: string;
  alt: string;
  details: string;
  price: string;
  specs: CarSpecs;
}

interface CarListingsProps {
  cars: Car[];
}

const CarListings: React.FC<CarListingsProps> = ({ cars }) => {
  const [selectedCarType, setSelectedCarType] = useState<string>("");

  const filteredCars = selectedCarType
    ? cars.filter((car) => car.type === selectedCarType)
    : cars;

  const handleBookNow = (carTitle: string) => {
    alert(`Cảm ơn bạn đã chọn đặt xe ${carTitle}! Đây là giao diện demo.`);
  };

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10"
      aria-label="Danh sách xe cho thuê"
    >
      <div className="mb-4">
        <label className="text-sm font-semibold mr-2" htmlFor="filter-car-type">
          Lọc theo loại xe:
        </label>
        <select
          id="filter-car-type"
          className="border border-gray-300 rounded px-2 py-1 text-sm"
          value={selectedCarType}
          onChange={(e) => setSelectedCarType(e.target.value)}
        >
          <option value="">Tất cả loại xe</option>
          <option value="economy">Economy</option>
          <option value="compact">Compact</option>
          <option value="midsize">Midsize</option>
          <option value="fullsize">Full Size</option>
          <option value="suv">SUV</option>
          <option value="luxury">Luxury</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCars.map((car) => (
          <article
            key={car.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
            tabIndex={0}
            aria-label={`${car.title}, giá ${car.price}`}
          >
            <Image
              width={400}
              height={200}
              src={car.image}
              alt={car.alt}
              className="w-full h-48 object-cover border-b border-gray-200"
            />
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold text-booking-blue">
                {car.title}
              </h3>
              <div className="text-sm text-gray-600 mt-1">{car.details}</div>

              <div className="flex gap-4 text-xs text-gray-600 mt-3">
                <span className="flex items-center">
                  <svg
                    className="w-4 h-4 mr-1 text-booking-button"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="7" r="4" />
                    <path d="M5 21v-2a4 4 0 0 1 8 0v2" />
                  </svg>
                  {car.specs.seats}
                </span>
                <span className="flex items-center">
                  <svg
                    className="w-4 h-4 mr-1 text-booking-button"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="6" y="6" width="12" height="12" rx="2" ry="2" />
                  </svg>
                  {car.specs.transmission}
                </span>
                <span className="flex items-center">
                  <svg
                    className="w-4 h-4 mr-1 text-booking-button"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 3v12h12v-12" />
                    <path d="M9 17l3 4 3-4" />
                  </svg>
                  {car.specs.fuel}
                </span>
              </div>

              <div className="text-lg font-semibold text-booking-button mt-3">
                {car.price}
              </div>

              <button
                className="mt-4 bg-yellow-400 text-booking-blue font-semibold text-sm py-2 px-4 rounded hover:bg-yellow-500 transition self-start"
                onClick={() => handleBookNow(car.title)}
              >
                Đặt ngay
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CarListings;
