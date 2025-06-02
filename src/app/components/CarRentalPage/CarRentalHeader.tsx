import Link from "next/link";
import Image from "next/image";
import UserDropdown from "../User/UserDropdown"; // Đảm bảo đường dẫn đúng với cấu trúc dự án
import Logo from "../../assets/logo-booking.png"; // Đảm bảo đường dẫn đúng với cấu trúc dự án

const CarRentalHeader = () => (
  <header className="bg-booking-blue text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav className="flex items-center justify-between h-20">
        <div className="flex items-center space-x-8">
          <Link
            href="/"
            className="font-extrabold text-lg leading-none select-none"
          >
            {/* Booking
            <span className="font-normal">.com</span> */}
            <Image
              alt="logologo"
              className="w-full h-16 object-cover"
              src={Logo}
              width={200} // Thay bằng kích thước thực tế của logo
              height={64} // Thay bằng kích thước thực tế của logo
            />
          </Link>
          <ul className="flex items-center space-x-6 text-sm font-normal">
            <li className="flex items-center space-x-1 cursor-pointer">
              <i className="fas fa-car-side text-white text-base"></i>
              <Link href="/">
                <span>Lưu trú</span>
              </Link>
            </li>
            <li>
              <button
                aria-current="page"
                className="flex items-center space-x-1 border border-white rounded-full px-4 py-1 text-white text-sm font-normal cursor-default hover:bg-white hover:text-[#4CAF50] transition"
              >
                <i className="fas fa-car text-white text-base"></i>
                <span>Thuê xe</span>
              </button>
            </li>
          </ul>
        </div>
        <div className="flex items-center space-x-4">
          <UserDropdown />
          <button
            aria-label="Open menu"
            className="md:hidden text-booking-blue text-xl focus:outline-none"
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>
    </div>
  </header>
);

export default CarRentalHeader;
