"use client"; // Đánh dấu là Client Component vì sử dụng useState

import { useState } from "react";

// Định nghĩa kiểu dữ liệu cho filters
interface SearchFilters {
  destination: string;
  checkInDate: string;
  checkOutDate: string;
  guests: string;
}

const SearchBar = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    destination: "",
    checkInDate: "",
    checkOutDate: "",
    guests: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo alert for search submission
    alert("Tìm kiếm đã được gửi! Đây là giao diện demo.");
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 -mt-10 relative z-20">
      <form
        onSubmit={handleSubmit}
        aria-label="Search form"
        className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0 max-w-5xl bg-white rounded-md p-2 border border-yellow-500 shadow-md"
        // className="bg-white border border-yellow-500 rounded-lg flex flex-col sm:flex-row sm:items-center justify-center sm:space-x-2 space-y-2 p-4 shadow-md"
      >
        {/* Destination */}
        <div className="flex-1 min-w-[150px]">
          <input
            suppressHydrationWarning
            aria-label="Destination input"
            className="w-full border border-yellow-500 rounded px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-200"
            placeholder="Bạn muốn đi đâu?"
            name="destination"
            value={filters.destination}
            onChange={handleInputChange}
            type="text"
          />
        </div>

        {/* Check-in Date */}
        <div className="flex-1 min-w-[150px]">
          <input
            aria-label="Check-in date input"
            className="w-full border border-yellow-500 rounded px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-200"
            placeholder="Ngày nhận phòng"
            name="checkInDate"
            value={filters.checkInDate}
            onChange={handleInputChange}
            type="date"
          />
        </div>

        {/* Check-out Date */}
        <div className="flex-1 min-w-[150px]">
          <input
            aria-label="Check-out date input"
            className="w-full border border-yellow-500 rounded px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-200"
            placeholder="Ngày trả phòng"
            name="checkOutDate"
            value={filters.checkOutDate}
            onChange={handleInputChange}
            type="date"
          />
        </div>

        {/* Guests */}
        <div className="flex-1 min-w-[150px]">
          <input
            suppressHydrationWarning
            aria-label="Guests input"
            className="w-full border border-yellow-500 rounded px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-200"
            placeholder="Số người"
            name="guests"
            value={filters.guests}
            onChange={handleInputChange}
            type="text"
          />
        </div>

        {/* Submit Button */}
        <button
          className="bg-green-600 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-green-700 transition-colors"
          type="submit"
          suppressHydrationWarning
        >
          Tìm
        </button>
      </form>
    </section>
  );
};

export default SearchBar;
