// "use client"; // Đánh dấu là Client Component vì sử dụng useState

// import { useState } from "react";

// // Định nghĩa kiểu dữ liệu cho filters
// interface SearchFilters {
//   destination: string;
//   checkInDate: string;
//   checkOutDate: string;
//   guests: string;
// }

// const SearchBar = () => {
//   const [filters, setFilters] = useState<SearchFilters>({
//     destination: "",
//     checkInDate: "",
//     checkOutDate: "",
//     guests: "",
//   });

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFilters((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     // Demo alert for search submission
//     alert("Tìm kiếm đã được gửi! Đây là giao diện demo.");
//   };

//   return (
//     <section className="max-w-[1200px] mx-auto px-4 -mt-10 relative z-20">
//       <form
//         onSubmit={handleSubmit}
//         aria-label="Search form"
//         className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0 max-w-5xl bg-white rounded-md p-2 border border-yellow-500 shadow-md"
//         // className="bg-white border border-yellow-500 rounded-lg flex flex-col sm:flex-row sm:items-center justify-center sm:space-x-2 space-y-2 p-4 shadow-md"
//       >
//         {/* Destination */}
//         <div className="flex-1 min-w-[150px]">
//           <input
//             suppressHydrationWarning
//             aria-label="Destination input"
//             className="w-full border border-yellow-500 rounded px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-200"
//             placeholder="Bạn muốn đi đâu?"
//             name="destination"
//             value={filters.destination}
//             onChange={handleInputChange}
//             type="text"
//           />
//         </div>

//         {/* Check-in Date */}
//         <div className="flex-1 min-w-[150px]">
//           <input
//             aria-label="Check-in date input"
//             className="w-full border border-yellow-500 rounded px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-200"
//             placeholder="Ngày nhận phòng"
//             name="checkInDate"
//             value={filters.checkInDate}
//             onChange={handleInputChange}
//             type="date"
//           />
//         </div>

//         {/* Check-out Date */}
//         <div className="flex-1 min-w-[150px]">
//           <input
//             aria-label="Check-out date input"
//             className="w-full border border-yellow-500 rounded px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-200"
//             placeholder="Ngày trả phòng"
//             name="checkOutDate"
//             value={filters.checkOutDate}
//             onChange={handleInputChange}
//             type="date"
//           />
//         </div>

//         {/* Guests */}
//         <div className="flex-1 min-w-[150px]">
//           <input
//             suppressHydrationWarning
//             aria-label="Guests input"
//             className="w-full border border-yellow-500 rounded px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-200"
//             placeholder="Số người"
//             name="guests"
//             value={filters.guests}
//             onChange={handleInputChange}
//             type="text"
//           />
//         </div>

//         {/* Submit Button */}
//         <button
//           className="bg-green-600 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-green-700 transition-colors"
//           type="submit"
//           suppressHydrationWarning
//         >
//           Tìm
//         </button>
//       </form>
//     </section>
//   );
// };

// export default SearchBar;

"use client"; // Đánh dấu là Client Component vì sử dụng useState và react-select

import { useState, useEffect } from "react";
import Select from "react-select";
import { useRouter } from "next/navigation";
import { SingleValue } from "react-select";

// Định nghĩa kiểu dữ liệu cho filters
interface SearchFilters {
  destination: string;
  checkInDate: string;
  checkOutDate: string;
  guests: string;
}

interface Option {
  value: string;
  label: string;
}

interface ActionMeta<T> {
  action: string; // Ví dụ: "select-option", "remove-value", v.v.
  option?: T; // Option được chọn hoặc bị xóa
  removedValue?: T; // Giá trị bị xóa (nếu có)
  name?: string; // Tên của trường (nếu áp dụng)
}

interface OnChangeHandler {
  (newValue: SingleValue<Option>, actionMeta: ActionMeta<Option>): void;
}

// Danh sách địa điểm (có giới hạn)
const destinationOptions = [
  { value: "ho-chi-minh", label: "TP. Hồ Chí Minh, Việt Nam" },
  { value: "da-lat", label: "Đà Lạt, Việt Nam" },
  { value: "vung-tau", label: "Vũng Tàu, Việt Nam" },
  { value: "ha-noi", label: "Hà Nội, Việt Nam" },
  { value: "da-nang", label: "Đà Nẵng, Việt Nam" },
  { value: "nha-trang", label: "Nha Trang, Việt Nam" },
];

const SearchBar = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    destination: "",
    checkInDate: "",
    checkOutDate: "",
    guests: "",
  });

  const [error, setError] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    const today = new Date();
    const formattedToday = today.toISOString().split("T")[0]; // Định dạng yyyy-MM-dd
    const twoDaysLater = new Date(today);
    twoDaysLater.setDate(today.getDate() + 2);
    const formattedTwoDaysLater = twoDaysLater.toISOString().split("T")[0];

    setFilters((prev) => ({
      ...prev,
      checkInDate: formattedToday,
      checkOutDate: formattedTwoDaysLater,
    }));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
    setError(""); // Xóa lỗi khi người dùng nhập
  };

  const handleSelectChange: OnChangeHandler = (newValue) => {
    setFilters((prev) => ({
      ...prev,
      destination: newValue?.value ? newValue.value : "",
    }));
    setError(""); // Xóa lỗi khi người dùng chọn
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Kiểm tra nếu thiếu bất kỳ trường nào
    if (
      !filters.destination ||
      !filters.checkInDate ||
      !filters.checkOutDate ||
      !filters.guests
    ) {
      setError(
        "Vui lòng điền đầy đủ 4 thông tin: Địa điểm, Ngày nhận, Ngày trả, Số người."
      );
      return;
    }

    // Demo alert for search submission
    // alert(`Tìm kiếm đã được gửi! Địa điểm: ${filters.destination}, Ngày nhận: ${filters.checkInDate}, Ngày trả: ${filters.checkOutDate}, Số người: ${filters.guests}`);
    router.push(
      `/search-results?destination=${filters.destination}&checkInDate=${filters.checkInDate}&checkOutDate=${filters.checkOutDate}&guests=${filters.guests}`
    );
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 -mt-10 relative z-20">
      <form
        onSubmit={handleSubmit}
        aria-label="Search form"
        className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0 max-w-5xl bg-white rounded-md p-2 shadow-md"
      >
        {/* Destination with Select */}
        <div className="flex-1 min-w-[150px]">
          <Select
            aria-label="Destination select"
            className="w-full text-sm placeholder-gray-400 focus:outline-none"
            classNamePrefix="custom-select" // Tùy chỉnh tiền tố class
            placeholder="Bạn muốn đi đâu?"
            options={destinationOptions}
            onChange={handleSelectChange}
            value={destinationOptions.find(
              (option) => option.value === filters.destination
            )}
            isSearchable={true} // Cho phép tìm kiếm
            isClearable={true} // Cho phép xóa lựa chọn
            maxMenuHeight={200} // Giới hạn chiều cao của dropdown
            styles={{
              control: (provided) => ({
                ...provided,
                minHeight: "40px", // Chiều cao giống input khác
                border: "1px solid #facc15", // Màu vàng giống hình (yellow-500)
                borderRadius: "0.375rem", // Bo góc giống input khác
                boxShadow: "none", // Loại bỏ shadow mặc định khi focus
                "&:hover": {
                  borderColor: "#facc15", // Giữ màu vàng khi hover
                },
              }),
              menu: (provided) => ({
                ...provided,
                borderRadius: "0.375rem", // Bo góc cho dropdown
              }),
            }}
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
            min={new Date().toISOString().split("T")[0]}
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
            min={filters.checkInDate || new Date().toISOString().split("T")[0]}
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

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </form>
    </section>
  );
};

export default SearchBar;
