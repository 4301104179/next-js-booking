"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import Header from "@/app/components/Header";
// import { auth } from "../../utils/firebase";
// import { onAuthStateChanged, User } from "firebase/auth";
import { useAuth } from "@/app/context/AuthContext";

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

  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  //     if (!currentUser) {
  //       router.push(
  //         `/login?from=${encodeURIComponent(pathname || "/profile/guest-user")}`
  //       );
  //     } else {
  //       setUser(currentUser);
  //     }
  //   });
  //   return () => unsubscribe();
  // }, [router, pathname]);

  const handleTabChange = (tab: "guBookings" | "guVehicleRentals") => {
    setActiveTab(tab);
  };

  // const handlePersonalFormSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();More actions
  //   alert("Guest personal information updated! (Demo)");
  // };

  // if (!user) return <div>Loading...</div>;

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  // return (
  //   <div className="bg-gray-100 text-gray-900 min-h-screen">
  //     <Header />
  //     <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
  //       <nav
  //         className="w-full md:w-72 bg-white rounded-lg border border-gray-200 shadow-sm"
  //         aria-label="Sidebar"
  //       >
  //         <ul className="divide-y divide-gray-200">
  //           <li>
  //             <Link
  //               href="/profile"
  //               className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
  //             >
  //               <i className="fas fa-search text-xs"></i> Thông tin cá nhân
  //             </Link>
  //           </li>
  //           <li>
  //             <Link
  //               href="/profile/hotel-owner"
  //               className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
  //             >
  //               <i className="fas fa-hotel text-xs"></i> Quản lý nơi lưu trú
  //             </Link>
  //           </li>
  //           <li>
  //             <Link
  //               href="/profile/guest-user"
  //               className="flex items-center gap-3 px-4 py-3 text-sm text-green-700 bg-green-50 rounded-lg"
  //             >
  //               <i className="fas fa-suitcase text-xs"></i> Quản lý thông tin
  //               thuê
  //             </Link>
  //           </li>
  //         </ul>
  //       </nav>

  //       <main className="flex-1">
  //         <nav
  //           className="flex border-b-2 border-gray-200 mb-5"
  //           role="tablist"
  //           aria-label="Guest User Sections"
  //         >
  //           <button
  //             className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
  //               activeTab === "guBookings"
  //                 ? "text-green-800 border-green-800"
  //                 : "border-transparent"
  //             } hover:text-green-700 transition-colors`}
  //             role="tab"
  //             aria-selected={activeTab === "guBookings"}
  //             onClick={() => setActiveTab("guBookings")}
  //           >
  //             Booking Orders
  //           </button>
  //           <button
  //             className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
  //               activeTab === "guVehicleRentals"
  //                 ? "text-green-800 border-green-800"
  //                 : "border-transparent"
  //             } hover:text-green-700 transition-colors`}
  //             role="tab"
  //             aria-selected={activeTab === "guVehicleRentals"}
  //             onClick={() => setActiveTab("guVehicleRentals")}
  //           >
  //             Vehicle Rental Orders
  //           </button>
  //         </nav>

  //         <div
  //           id="guBookings"
  //           className={`tab-content ${
  //             activeTab === "guBookings" ? "block" : "hidden"
  //           } animate-fadeIn`}
  //           role="tabpanel"
  //         >
  //           <h2 className="text-xl font-bold mb-4">Manage Booking Orders</h2>
  //           <div className="max-w-4xl">
  //             {guBookings.map((booking) => (
  //               <div
  //                 key={booking.id}
  //                 className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 mb-4"
  //               >
  //                 <div className="font-bold text-base text-green-800 mb-2">
  //                   Booking ID: {booking.id} - {booking.hotel}
  //                 </div>
  //                 <div className="text-sm text-gray-700">
  //                   Room Type: {booking.room}
  //                 </div>
  //                 <div className="text-sm text-gray-700">
  //                   Check-in: {booking.checkIn}
  //                 </div>
  //                 <div className="text-sm text-gray-700">
  //                   Check-out: {booking.checkOut}
  //                 </div>
  //                 <div
  //                   className={`mt-2 font-semibold ${
  //                     booking.status.toLowerCase() === "cancelled"
  //                       ? "text-red-700"
  //                       : "text-green-700"
  //                   }`}
  //                 >
  //                   {booking.status}
  //                 </div>
  //               </div>
  //             ))}
  //           </div>
  //         </div>

  //         <div
  //           id="guVehicleRentals"
  //           className={`tab-content ${
  //             activeTab === "guVehicleRentals" ? "block" : "hidden"
  //           } animate-fadeIn`}
  //           role="tabpanel"
  //         >
  //           <h2 className="text-xl font-bold mb-4">
  //             Manage Vehicle Rental Orders
  //           </h2>
  //           <div className="max-w-4xl">
  //             {vehicleRentals.map((rental) => (
  //               <div
  //                 key={rental.id}
  //                 className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 mb-4"
  //               >
  //                 <div className="font-bold text-base text-green-800 mb-2">
  //                   Rental ID: {rental.id} - {rental.vehicle}
  //                 </div>
  //                 <div className="text-sm text-gray-700">
  //                   Start Date: {rental.rentalStart}
  //                 </div>
  //                 <div className="text-sm text-gray-700">
  //                   End Date: {rental.rentalEnd}
  //                 </div>
  //                 <div className="mt-2 font-semibold text-green-700">
  //                   {rental.status}
  //                 </div>
  //               </div>
  //             ))}
  //           </div>
  //         </div>
  //       </main>
  //     </div>
  //   </div>
  // );
  
  return (
    <div className="bg-gray-100 text-gray-900 min-h-screen">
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
                <i className="fas fa-suitcase text-xs"></i>
                Quản lý thông tin thuê
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right content */}
        <main className="flex-1">
          <nav
            className="flex border-b-2 border-gray-200 mb-5"
            role="tablist"
            aria-label="Guest User Sections"
          >
            <button
              className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
                activeTab === "guBookings"
                  ? "text-green-800 border-green-800"
                  : "border-transparent"
              } hover:text-green-700 transition-colors`}
              role="tab"
              aria-selected={activeTab === "guBookings"}
              aria-controls="guBookings"
              onClick={() => handleTabChange("guBookings")}
            >
              Booking Orders
            </button>
            <button
              className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
                activeTab === "guVehicleRentals"
                  ? "text-green-800 border-green-800"
                  : "border-transparent"
              } hover:text-green-700 transition-colors`}
              role="tab"
              aria-selected={activeTab === "guVehicleRentals"}
              aria-controls="guVehicleRentals"
              onClick={() => handleTabChange("guVehicleRentals")}
            >
              Vehicle Rental Orders
            </button>
          </nav>

          <div
            id="guBookings"
            className={`tab-content ${
              activeTab === "guBookings" ? "block" : "hidden"
            } animate-fadeIn`}
            role="tabpanel"
            aria-labelledby="tab-guBookings"
          >
            <h2 className="text-xl font-bold mb-4">Manage Booking Orders</h2>
            <div className="max-w-4xl">
              {guBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 mb-4"
                >
                  <div className="font-bold text-base text-green-800 mb-2">
                    Booking ID: {booking.id} - {booking.hotel}
                  </div>
                  <div className="text-sm text-gray-700">
                    Room Type: {booking.room}
                  </div>
                  <div className="text-sm text-gray-700">
                    Check-in: {booking.checkIn}
                  </div>
                  <div className="text-sm text-gray-700">
                    Check-out: {booking.checkOut}
                  </div>
                  <div
                    className={`mt-2 font-semibold ${
                      booking.status.toLowerCase() === "cancelled"
                        ? "text-red-700"
                        : "text-green-700"
                    }`}
                  >
                    {booking.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            id="guVehicleRentals"
            className={`tab-content ${
              activeTab === "guVehicleRentals" ? "block" : "hidden"
            } animate-fadeIn`}
            role="tabpanel"
            aria-labelledby="tab-guVehicleRentals"
          >
            <h2 className="text-xl font-bold mb-4">
              Manage Vehicle Rental Orders
            </h2>
            <div className="max-w-4xl">
              {vehicleRentals.map((rental) => (
                <div
                  key={rental.id}
                  className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 mb-4"
                >
                  <div className="font-bold text-base text-green-800 mb-2">
                    Rental ID: {rental.id} - {rental.vehicle}
                  </div>
                  <div className="text-sm text-gray-700">
                    Start Date: {rental.rentalStart}
                  </div>
                  <div className="text-sm text-gray-700">
                    End Date: {rental.rentalEnd}
                  </div>
                  <div className="mt-2 font-semibold text-green-700">
                    {rental.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default GuestUser;
