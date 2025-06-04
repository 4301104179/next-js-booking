// import Link from "next/link";
// import Image from "next/image";
// import UserDropdown from "./User/UserDropdown";
// import Logo from "../assets/logo-booking.png";

// const Header = () => (
//   <header className="bg-booking-blue text-white">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <nav className="flex items-center justify-between h-20">
//         <div className="flex items-center space-x-8">
//           <Link
//             className="font-extrabold text-lg leading-none select-none"
//             href="/"
//           >
//             <Image
//               alt="logologo"
//               className="w-full h-16 object-cover"
//               src={Logo} // Đặt logo trong thư mục public
//               width={90} // Thêm width và height cho Image
//               height={30}
//             />
//           </Link>
//           <ul className="flex items-center space-x-6 text-sm font-normal">
//             <li>
//               <button
//                 aria-current="page"
//                 className="flex items-center space-x-1 border border-white rounded-full px-4 py-1 text-white text-sm font-normal cursor-default hover:bg-white hover:text-[#4CAF50] transition"
//               >
//                 <i className="fas fa-car text-white text-base"></i>
//                 <span>Lưu trú</span>
//               </button>
//             </li>
//             <li>
//               <Link href="/car-rental">
//                 <span>Thuê xe</span>
//               </Link>
//             </li>
//           </ul>
//         </div>
//         <div className="flex items-center space-x-4">
//           <UserDropdown />
//           <button
//             aria-label="Open menu"
//             className="md:hidden text-booking-blue text-xl focus:outline-none"
//           >
//             <i className="fas fa-bars"></i>
//           </button>
//         </div>
//       </nav>
//     </div>
//   </header>
// );

// export default Header;
"use client";

import Link from "next/link";
import Image from "next/image";
import UserDropdown from "./User/UserDropdown";
import LogoWeb from "../assets/logo-booking.png";
import LogoMobile from "../assets/logo-mobile.png";

interface HeaderProps {
  activeTab?: "home" | "car-rental";
}

const Header: React.FC<HeaderProps> = ({ activeTab }) => {
  console.log(activeTab);
  return (
    <header className="bg-booking-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className="font-extrabold text-lg leading-none select-none"
            >
              {/* Logo for desktop */}
              <div className="relative hidden md:block">
                <Image
                  alt="logo"
                  className="w-full h-20 object-contain"
                  src={LogoWeb}
                  width={200}
                  height={64}
                />
              </div>
              {/* Logo for mobile */}
              <div className="relative block md:hidden">
                <Image
                  alt="logo"
                  className="w-full h-[3.5rem] object-contain"
                  src={LogoMobile}
                  width={200}
                  height={64}
                />
              </div>
            </Link>

            <ul className="flex items-center space-x-6 text-sm font-normal">
              {/* Lưu trú */}
              <li>
                {activeTab === "home" ? (
                  <button
                    aria-current="page"
                    className="flex items-center space-x-1 border border-white rounded-full px-4 py-1 text-white text-sm font-normal cursor-default hover:bg-white hover:text-[#4CAF50] transition"
                  >
                    <i className="fas fa-car text-white text-base"></i>
                    <span>Lưu trú</span>
                  </button>
                ) : (
                  <Link
                    href="/"
                    className="flex items-center space-x-1 hover:text-white/80"
                  >
                    <i className="fas fa-car-side text-white text-base"></i>
                    <span>Lưu trú</span>
                  </Link>
                )}
              </li>

              {/* Thuê xe */}
              <li>
                {activeTab === "car-rental" ? (
                  <button
                    aria-current="page"
                    className="flex items-center space-x-1 border border-white rounded-full px-4 py-1 text-white text-sm font-normal cursor-default hover:bg-white hover:text-[#4CAF50] transition"
                  >
                    <i className="fas fa-car text-white text-base"></i>
                    <span>Thuê xe</span>
                  </button>
                ) : (
                  <Link
                    href="/car-rental"
                    className="flex items-center space-x-1 hover:text-white/80"
                  >
                    <span>Thuê xe</span>
                  </Link>
                )}
              </li>
            </ul>
          </div>

          <div className="flex items-center space-x-4">
            <UserDropdown />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
