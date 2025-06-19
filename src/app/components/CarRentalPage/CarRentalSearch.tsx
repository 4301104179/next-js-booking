"use client";

import { useState, useEffect } from "react";

// Định nghĩa kiểu dữ liệu cho filters
interface Filters {
  location: string;
  pickupDate: string;
  pickupTime: string;
  dropoffDate: string;
  dropoffTime: string;
  carType: string;
}

interface CarSpecs {
  seats: string;
  transmission: string;
  fuel: string;
}

interface Car {
  id: string;
  title: string;
  type: string;
  image: string;
  alt: string;
  details: string;
  price: string;
  specs: CarSpecs;
}

// Định nghĩa kiểu dữ liệu cho props
interface CarRentalSearchProps {
  cars: Car[]; // Có thể tinh chỉnh kiểu dữ liệu cho cars tùy theo cấu trúc thực tế
}

const CarRentalSearch: React.FC<CarRentalSearchProps> = ({ cars }) => {
  const [filters, setFilters] = useState<Filters>({
    location: "",
    pickupDate: "",
    pickupTime: "",
    dropoffDate: "",
    dropoffTime: "",
    carType: "",
  });

  console.log(cars, "cars from CarRentalSearch");
  useEffect(() => {
    const today = new Date();
    const formattedToday = today.toISOString().split("T")[0]; // Định dạng yyyy-MM-dd
    const twoDaysLater = new Date(today);
    twoDaysLater.setDate(today.getDate() + 2);
    const formattedTwoDaysLater = twoDaysLater.toISOString().split("T")[0];

    setFilters((prev) => ({
      ...prev,
      pickupDate: formattedToday,
      dropoffDate: formattedTwoDaysLater,
    }));
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo alert for search submission
    alert(
      "Tìm kiếm đã được gửi! Đây là giao diện demo, danh sách xe sẽ được lọc dựa trên loại xe."
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0 max-w-5xl bg-white rounded-md p-2 border border-yellow-500 shadow-md"
      >
        <div className="flex items-center border border-yellow-500 rounded-md px-3 py-2 min-w-[130px]">
          <i className="far fa-calendar-alt text-gray-400 mr-2"></i>
          <div className="flex flex-col text-xs text-gray-700">
            <span className="font-semibold text-black">Địa điểm nhận xe</span>
            <input
              autoComplete="off"
              className="bg-transparent placeholder-gray-400 text-black text-sm w-full focus:outline-none"
              id="location"
              name="location"
              placeholder="Địa điểm nhận xe"
              type="search"
              value={filters.location}
              onChange={handleInputChange}
            />
          </div>
        </div>
        <div className="flex items-center border border-yellow-500 rounded-md px-3 py-2 min-w-[130px]">
          <i className="far fa-calendar-alt text-gray-400 mr-2"></i>
          <div className="flex flex-col text-xs text-gray-700">
            <span className="font-semibold text-black">Ngày nhận xe</span>
            <input
              className="bg-transparent text-gray-700 text-xs w-full focus:outline-none"
              id="pickup-date"
              name="pickupDate"
              type="date"
              value={filters.pickupDate}
              onChange={handleInputChange}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>
        </div>
        <div className="flex items-center border border-yellow-500 rounded-md px-3 py-2 min-w-[90px]">
          <i className="far fa-clock text-gray-400 mr-2"></i>
          <div className="flex flex-col text-xs text-gray-700">
            <span className="font-semibold text-black">Giờ nhận xe</span>
            <input
              className="bg-transparent text-gray-700 text-xs w-full focus:outline-none"
              id="pickup-time"
              name="pickupTime"
              type="time"
              value={filters.pickupTime}
              onChange={handleInputChange}
            />
          </div>
        </div>
        <div className="flex items-center border border-yellow-500 rounded-md px-3 py-2 min-w-[130px]">
          <i className="far fa-calendar-alt text-gray-400 mr-2"></i>
          <div className="flex flex-col text-xs text-gray-700">
            <span className="font-semibold text-black">Ngày trả xe</span>
            <input
              className="bg-transparent text-gray-700 text-xs w-full focus:outline-none"
              id="dropoff-date"
              name="dropoffDate"
              type="date"
              value={filters.dropoffDate}
              onChange={handleInputChange}
              min={filters.checkInDate || new Date().toISOString().split("T")[0]}
            />
          </div>
        </div>
        <div className="flex items-center border border-yellow-500 rounded-md px-3 py-2 min-w-[90px]">
          <i className="far fa-clock text-gray-400 mr-2"></i>
          <div className="flex flex-col text-xs text-gray-700">
            <span className="font-semibold text-black">Giờ trả xe</span>
            <input
              className="bg-transparent text-gray-700 text-xs w-full focus:outline-none"
              id="dropoff-time"
              name="dropoffTime"
              type="time"
              value={filters.dropoffTime}
              onChange={handleInputChange}
            />
          </div>
        </div>
        <div className="flex items-center border border-yellow-500 rounded-md px-3 py-2 min-w-[150px]">
          <i className="fas fa-car text-gray-400 mr-2"></i>
          <div className="flex flex-col text-xs text-gray-700">
            <span className="font-semibold text-black">Loại xe</span>
            <select
              className="bg-transparent text-gray-700 text-xs w-full focus:outline-none"
              id="car-type"
              name="carType"
              value={filters.carType}
              onChange={handleInputChange}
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
        </div>
        <button
          className="bg-booking-button text-white px-5 py-2 rounded text-sm font-semibold whitespace-nowrap hover:bg-booking-button-hover"
          type="submit"
        >
          Tìm kiếm
        </button>
      </form>
      <div className="mt-2 flex items-center space-x-4 text-sm">
        <label className="flex items-center space-x-2 cursor-pointer select-none">
          <input className="w-4 h-4 border-gray-300 rounded" type="checkbox" />
          <span>Trả xe tại địa điểm khác</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer select-none">
          <input
            aria-checked="true"
            defaultChecked={true}
            className="w-4 h-4 border-gray-300 rounded"
            type="checkbox"
          />
          <span>Người lái xe tuổi từ 30 - 65?</span>
        </label>
      </div>
    </section>
  );
};

export default CarRentalSearch;
