"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { auth } from "../../utils/firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "@/app/context/AuthContext";

// Định nghĩa kiểu dữ liệu cho user từ Firebase
// interface FirebaseUser {
//   displayName?: string | null | undefined; // Thêm undefined nếu cần
//   photoURL?: string | null | undefined; // Thêm undefined nếu cần
// }

const UserDropdown: React.FC = () => {
  // const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, loading } = useAuth();
  console.log("pathname", pathname);

  // Theo dõi trạng thái đăng nhập của user
  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  //     setUser(currentUser);
  //   });
  //   return () => unsubscribe();
  // }, []);

  // Đóng dropdown khi click bên ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Xử lý đăng xuất
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setIsOpen(false);
      router.push("/login");
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center space-x-4 text-sm font-normal">
        <span>VNĐ</span>
        <div className="bg-white text-booking-blue rounded px-3 py-1.5 font-semibold">
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center space-x-4 text-sm font-normal">
        {/* <span>VNĐ</span> */}
        <Link
          href="/login"
          className="bg-white text-booking-blue rounded px-3 py-1.5 font-semibold hover:bg-gray-100"
        >
          Đăng ký
        </Link>
        <Link
          href="/login"
          className="bg-white text-booking-blue rounded px-3 py-1.5 font-semibold hover:bg-gray-100"
        >
          Đăng nhập
        </Link>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center space-x-2 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="User menu"
      >
        <Image
          src={
            user.photoURL ||
            "https://lh3.googleusercontent.com/a/ACg8ocLuZBhUK17rVBFZQhrQUf83TisrQpRXnDT7IBWDDnt3wEJLCQ=s96-c6"
          }
          alt="User avatar"
          className="w-8 h-8 rounded-full border border-gray-300"
          width={32}
          height={32}
          priority // Tải nhanh hình ảnh avatar
        />
        <span className="text-white text-sm font-semibold hidden md:block">
          {user.displayName || "User"}
        </span>
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
          <div className="py-1">
            <Link
              href="/profile"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Tài khoản
            </Link>
            <Link
              href="/profile/guest-user"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Đặt chỗ và chuyến đi
            </Link>
            <Link
              href="/profile/hotel-owner"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Đăng chỗ nghỉ của bạn
            </Link>
            <button
              onClick={handleSignOut}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Đăng Xuất
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;
