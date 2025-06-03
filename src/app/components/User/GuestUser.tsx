"use client"; // Đánh dấu component là Client Component vì sử dụng useEffect và useState

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import Header from "@/app/components/Header";
import { useAuth } from "@/app/context/AuthContext";

// Định nghĩa kiểu dữ liệu
interface Booking {
  id: string;
  hotel: string;
  room: string;
  checkIn: string;
  checkOut: string;
  status: string;
}

interface VehicleRental {
  id: string;
  vehicle: string;
  rentalStart: string;
  rentalEnd: string;
  status: string;
}

const GuestUser = () => {
  // const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<"guBookings" | "guVehicleRentals">(
    "guBookings"
  );
  const [guBookings] = useState<Booking[]>([
    {
      id: "BG1001",
      hotel: "Sunrise Hotel",
      room: "Deluxe",
      checkIn: "2024-06-20",
      checkOut: "2024-06-23",
      status: "Confirmed",
    },
    {
      id: "BG1002",
      hotel: "Mountain Inn",
      room: "Single",
      checkIn: "2024-07-15",
      checkOut: "2024-07-18",
      status: "Cancelled",
    },
  ]);
  const [vehicleRentals] = useState<VehicleRental[]>([
    {
      id: "VR3001",
      vehicle: "Toyota Corolla",
      rentalStart: "2024-06-21",
      rentalEnd: "2024-06-23",
      status: "Completed",
    },
    {
      id: "VR3002",
      vehicle: "Ford Fiesta",
      rentalStart: "2024-07-10",
      rentalEnd: "2024-07-12",
      status: "Confirmed",
    },
  ]);
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push(
        `/login?from=${encodeURIComponent(pathname || "/profile/guest-user")}`
      );
    }
  }, [user, loading, router, pathname]);

  const handleTabChange = (tab: "guBookings" | "guVehicleRentals") => {
    setActiveTab(tab);
  };

  // const handlePersonalFormSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   alert("Guest personal information updated! (Demo)");
  // };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="bg-white font-sans text-gray-900">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
        {/* Left menu */}
        <nav
          className="w-full md:w-72 bg-white rounded-lg border border-gray-200 shadow-sm"
          aria-label="Sidebar"
        >
          <ul className="divide-y divide-gray-200">
            <li>
              <Link
                href="/profile"
                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                <i className="fas fa-search text-xs"></i>
                Thông tin cá nhân
              </Link>
            </li>
            <li>
              <Link
                href="/profile/hotel-owner"
                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                <i className="fas fa-hotel text-xs"></i>
                Quản lý nơi lưu trú
              </Link>
            </li>
            <li>
              <Link
                href="/profile/guest-user"
                className="flex items-center gap-3 px-4 py-3 text-sm text-green-700 bg-green-50 rounded-lg"
              >
                <i className="fas fa-user-friends text-xs"></i>
                Quản lý thông tin thuê
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right content */}
        <section className="flex-1">
          <h1 className="text-xl font-extrabold mb-1">Đặt chỗ và chuyến đi</h1>
          <p className="text-xs text-gray-600 mb-4">
            Quản lý đặt chỗ và chuyến đi của bạn
          </p>

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => handleTabChange("guBookings")}
                className={`${
                  activeTab === "guBookings"
                    ? "border-booking-button text-booking-button"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Đặt chỗ
              </button>
              <button
                onClick={() => handleTabChange("guVehicleRentals")}
                className={`${
                  activeTab === "guVehicleRentals"
                    ? "border-booking-button text-booking-button"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Thuê xe
              </button>
            </nav>
          </div>

          {/* Tab content */}
          {activeTab === "guBookings" ? (
            <div className="space-y-4">
              {guBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-sm">{booking.hotel}</h3>
                      <p className="text-xs text-gray-600">{booking.room}</p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded ${
                        booking.status === "Confirmed"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-600">
                    <p>Check-in: {booking.checkIn}</p>
                    <p>Check-out: {booking.checkOut}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {vehicleRentals.map((rental) => (
                <div
                  key={rental.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-sm">
                        {rental.vehicle}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded ${
                        rental.status === "Completed"
                          ? "bg-gray-100 text-gray-800"
                          : rental.status === "Confirmed"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {rental.status}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-600">
                    <p>Ngày bắt đầu: {rental.rentalStart}</p>
                    <p>Ngày kết thúc: {rental.rentalEnd}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default GuestUser;
