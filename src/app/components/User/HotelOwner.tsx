// "use client"; // Đánh dấu component là Client Component vì sử dụng useEffect và useStateMore actions

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { useRouter, usePathname } from "next/navigation";
// import { auth } from "../../utils/firebase";
// import { onAuthStateChanged, User } from "firebase/auth";
// import Header from "@/app/components/Header";

// // Định nghĩa kiểu dữ liệu
// interface HotelForm {
//   hotelName: string;
//   description: string;
//   starRating: string;
//   hotelType: string;
//   address: string;
//   city: string;
//   country: string;
//   zipCode: string;
//   phone: string;
//   email: string;
//   website: string;
//   socialMedia: string;
//   amenities: string[];
//   checkinTime: string;
//   checkoutTime: string;
//   cancellationPolicy: string;
//   houseRules: string;
// }

// interface Room {
//   roomNumber: string;
//   roomType: string;
//   beds: number;
//   price: number;
// }

// interface RoomForm {
//   roomNumber: string;
//   roomType: string;
//   beds: string;
//   price: string;
// }

// interface Booking {
//   id: string;
//   guestName: string;
//   roomNumber: string;
//   checkIn: string;
//   checkOut: string;
//   status: string;
// }

// const HotelOwner = () => {
//   const [user, setUser] = useState<User | null>(null);
//   const [activeTab, setActiveTab] = useState<
//     "hoUploadHotel" | "hoRooms" | "hoBookings" | "hoReports"
//   >("hoUploadHotel");
//   const [hotels, setHotels] = useState<HotelForm[]>([]);
//   const [editingHotelIndex, setEditingHotelIndex] = useState<number>(-1);
//   const [isHotelModalOpen, setIsHotelModalOpen] = useState<boolean>(false);
//   const [showWelcome, setShowWelcome] = useState<boolean>(true);
//   const [hotelForm, setHotelForm] = useState<HotelForm>({
//     hotelName: "",
//     description: "",
//     starRating: "",
//     hotelType: "",
//     address: "",
//     city: "",
//     country: "",
//     zipCode: "",
//     phone: "",
//     email: "",
//     website: "",
//     socialMedia: "",
//     amenities: [],
//     checkinTime: "",
//     checkoutTime: "",
//     cancellationPolicy: "",
//     houseRules: "",
//   });
//   const [rooms, setRooms] = useState<Room[]>([
//     { roomNumber: "101", roomType: "Đơn", beds: 1, price: 50 },
//     { roomNumber: "102", roomType: "Đôi", beds: 2, price: 75 },
//     { roomNumber: "201", roomType: "Suite", beds: 3, price: 150 },
//   ]);
//   const [editingRoomIndex, setEditingRoomIndex] = useState<number>(-1);
//   const [isRoomModalOpen, setIsRoomModalOpen] = useState<boolean>(false);
//   const [roomForm, setRoomForm] = useState<RoomForm>({
//     roomNumber: "",
//     roomType: "",
//     beds: "",
//     price: "",
//   });
//   const [hoBookings, setHoBookings] = useState<Booking[]>([
//     {
//       id: "B001",
//       guestName: "Alice Johnson",
//       roomNumber: "101",
//       checkIn: "2024-07-01",
//       checkOut: "2024-07-05",
//       status: "Confirmed",
//     },
//     {
//       id: "B002",
//       guestName: "Bob Smith",
//       roomNumber: "201",
//       checkIn: "2024-07-03",
//       checkOut: "2024-07-07",
//       status: "Checked-In",
//     },
//   ]);
//   const router = useRouter();
//   const pathname = usePathname();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       if (!currentUser) {
//         router.push(
//           `/login?from=${encodeURIComponent(
//             pathname || "/profile/hotel-owner"
//           )}`
//         );
//       } else {
//         setUser(currentUser);
//       }
//     });
//     return () => unsubscribe();
//   }, [router, pathname]);

//   const handleTabChange = (
//     tab: "hoUploadHotel" | "hoRooms" | "hoBookings" | "hoReports"
//   ) => {
//     setActiveTab(tab);
//     if (tab !== "hoUploadHotel") {
//       setShowWelcome(false);
//     }
//   };

//   const startHotelSetup = () => {
//     setShowWelcome(false);
//   };

//   const openHotelModal = () => {
//     setEditingHotelIndex(-1);
//     setHotelForm({
//       hotelName: "",
//       description: "",
//       starRating: "",
//       hotelType: "",
//       address: "",
//       city: "",
//       country: "",
//       zipCode: "",
//       phone: "",
//       email: "",
//       website: "",
//       socialMedia: "",
//       amenities: [],
//       checkinTime: "",
//       checkoutTime: "",
//       cancellationPolicy: "",
//       houseRules: "",
//     });
//     setIsHotelModalOpen(true);
//   };

//   const openHotelModalForEdit = (index: number) => {
//     const hotel = hotels[index];
//     setEditingHotelIndex(index);
//     setHotelForm({
//       hotelName: hotel.hotelName,
//       description: hotel.description,
//       starRating: hotel.starRating,
//       hotelType: hotel.hotelType,
//       address: hotel.address,
//       city: hotel.city,
//       country: hotel.country,
//       zipCode: hotel.zipCode,
//       phone: hotel.phone,
//       email: hotel.email,
//       website: hotel.website,
//       socialMedia: hotel.socialMedia,
//       amenities: hotel.amenities,
//       checkinTime: hotel.checkinTime,
//       checkoutTime: hotel.checkoutTime,
//       cancellationPolicy: hotel.cancellationPolicy,
//       houseRules: hotel.houseRules,
//     });
//     setIsHotelModalOpen(true);
//   };

//   const closeHotelModal = () => {
//     setIsHotelModalOpen(false);
//     setEditingHotelIndex(-1);
//   };

//   const handleHotelFormSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const { hotelName } = hotelForm;

//     if (!hotelName.trim()) {
//       alert("Hotel Name is required.");
//       return;
//     }

//     const newHotel = { ...hotelForm };

//     if (editingHotelIndex >= 0) {
//       const updatedHotels = [...hotels];
//       updatedHotels[editingHotelIndex] = newHotel;
//       setHotels(updatedHotels);
//     } else {
//       setHotels([...hotels, newHotel]);
//     }

//     closeHotelModal();
//     alert("Hotel information saved (demo). You can now manage rooms.");
//     handleTabChange("hoRooms");
//   };

//   const handleHotelDelete = (index: number) => {
//     if (window.confirm("Are you sure you want to delete this hotel?")) {
//       const updatedHotels = hotels.filter((_, i) => i !== index);
//       setHotels(updatedHotels);
//     }
//   };

//   const handleAmenityChange = (amenity: string) => {
//     const updatedAmenities = hotelForm.amenities.includes(amenity)
//       ? hotelForm.amenities.filter((a) => a !== amenity)
//       : [...hotelForm.amenities, amenity];
//     setHotelForm({ ...hotelForm, amenities: updatedAmenities });
//   };

//   const openRoomModal = () => {
//     setEditingRoomIndex(-1);
//     setRoomForm({ roomNumber: "", roomType: "", beds: "", price: "" });
//     setIsRoomModalOpen(true);
//   };

//   const openRoomModalForEdit = (index: number) => {
//     const room = rooms[index];
//     setEditingRoomIndex(index);
//     setRoomForm({
//       roomNumber: room.roomNumber,
//       roomType: room.roomType,
//       beds: room.beds.toString(),
//       price: room.price.toString(),
//     });
//     setIsRoomModalOpen(true);
//   };

//   const closeRoomModal = () => {
//     setIsRoomModalOpen(false);
//     setEditingRoomIndex(-1);
//   };

//   const handleRoomFormSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const { roomNumber, roomType, beds, price } = roomForm;

//     if (!roomNumber || !roomType || !beds || !price) {
//       alert("Please fill in all room details correctly.");
//       return;
//     }

//     const newRoom: Room = {
//       roomNumber,
//       roomType,
//       beds: parseInt(beds),
//       price: parseFloat(price),
//     };

//     if (editingRoomIndex >= 0) {
//       const updatedRooms = [...rooms];
//       updatedRooms[editingRoomIndex] = newRoom;
//       setRooms(updatedRooms);
//     } else {
//       if (rooms.some((r) => r.roomNumber === roomNumber)) {
//         alert("Room number already exists.");
//         return;
//       }
//       setRooms([...rooms, newRoom]);
//     }

//     closeRoomModal();
//   };

//   const handleRoomDelete = (index: number) => {
//     if (window.confirm("Are you sure you want to delete this room?")) {
//       const updatedRooms = rooms.filter((_, i) => i !== index);
//       setRooms(updatedRooms); // Sửa lỗi: thay updatedHotels bằng updatedRooms
//     }
//   };

//   if (!user) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="bg-gray-100 text-gray-900 min-h-screen">
//       <Header />
//       <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
//         {/* Left menu */}
//         <nav
//           className="w-full md:w-72 bg-white rounded-lg border border-gray-200 shadow-sm"
//           aria-label="Sidebar"
//         >
//           <ul className="divide-y divide-gray-200">
//             <li>
//               <Link
//                 href="/profile"
//                 className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
//               >
//                 <i className="fas fa-search text-xs"></i>
//                 Thông tin cá nhân
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/profile/hotel-owner"
//                 className="flex items-center gap-3 px-4 py-3 text-sm text-green-700 bg-green-50 rounded-lg"
//               >
//                 <i className="fas fa-hotel text-xs"></i>
//                 Quản lý nơi lưu trú
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/profile/guest-user"
//                 className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
//               >
//                 <i className="fas fa-suitcase text-xs"></i>
//                 Quản lý thông tin thuê
//               </Link>
//             </li>
//           </ul>
//         </nav>

//         {/* Right content */}
//         <main className="flex-1">
//           <nav
//             className="flex border-b-2 border-gray-200 mb-5"
//             role="tablist"
//             aria-label="Hotel Owner Sections"
//           >
//             <button
//               className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
//                 activeTab === "hoUploadHotel"
//                   ? "text-green-800 border-green-800"
//                   : "border-transparent"
//               } hover:text-green-700 transition-colors`}
//               role="tab"
//               aria-selected={activeTab === "hoUploadHotel"}
//               aria-controls="hoUploadHotel"
//               onClick={() => handleTabChange("hoUploadHotel")}
//             >
//               Tải lên khách sạn
//             </button>
//             <button
//               className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
//                 activeTab === "hoRooms"
//                   ? "text-green-800 border-green-800"
//                   : "border-transparent"
//               } hover:text-green-700 transition-colors`}
//               role="tab"
//               aria-selected={activeTab === "hoRooms"}
//               aria-controls="hoRooms"
//               onClick={() => handleTabChange("hoRooms")}
//             >
//               Thông tin phòng
//             </button>
//             <button
//               className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
//                 activeTab === "hoBookings"
//                   ? "text-green-800 border-green-800"
//                   : "border-transparent"
//               } hover:text-green-700 transition-colors`}
//               role="tab"
//               aria-selected={activeTab === "hoBookings"}
//               aria-controls="hoBookings"
//               onClick={() => handleTabChange("hoBookings")}
//             >
//               Đơn đặt phòng
//             </button>
//             <button
//               className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
//                 activeTab === "hoReports"
//                   ? "text-green-800 border-green-800"
//                   : "border-transparent"
//               } hover:text-green-700 transition-colors`}
//               role="tab"
//               aria-selected={activeTab === "hoReports"}
//               aria-controls="hoReports"
//               onClick={() => handleTabChange("hoReports")}
//             >
//               Báo cáo
//             </button>
//           </nav>

//           <div
//             id="hoUploadHotel"
//             className={`tab-content ${
//               activeTab === "hoUploadHotel" ? "block" : "hidden"
//             } animate-fadeIn`}
//             role="tabpanel"
//             aria-labelledby="tab-hoUploadHotel"
//           >
//             {showWelcome ? (
//               <div className="text-center mt-12 p-6 border-2 border-dashed border-green-800 rounded-lg text-green-800">
//                 <h2 className="text-xl font-bold mb-4">
//                   Chào mừng! Hãy thiết lập hồ sơ cho khách sạn hoặc khu nghỉ dưỡng của bạn.
//                 </h2>
//                 <p className="mb-4">
//                   Để bắt đầu, vui lòng tải lên thông tin về khách sạn hoặc khu
//                   nghỉ dưỡng của bạn, bao gồm vị trí và chi tiết phòng.
//                 </p>
//                 <button
//                   onClick={startHotelSetup}
//                   className="bg-green-800 text-white font-bold text-base px-6 py-3 rounded-lg hover:bg-green-900 transition-colors"
//                 >
//                   Bắt đầu
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <h2 className="text-xl font-bold mb-4">
//                   Thông tin khách sạn/khu nghỉ dưỡng
//                 </h2>
//                 <button
//                   onClick={openHotelModal}
//                   className="mb-4 px-5 py-3 bg-green-800 text-white font-bold text-base rounded-md hover:bg-green-900 transition-colors"
//                 >
//                   Thêm khách sạn mới
//                 </button>
//                 <table className="w-full border-collapse mb-8 text-sm">
//                   <thead>
//                     <tr>
//                       <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                         Tên khách sạn
//                       </th>
//                       <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                         Loại
//                       </th>
//                       <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                         Xếp hạng sao
//                       </th>
//                       <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                         Thành phố
//                       </th>
//                       <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                         Hành động
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {hotels.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={5}
//                           className="text-center p-3 text-gray-600"
//                         >
//                           Chưa có khách sạn nào được thêm.
//                         </td>
//                       </tr>
//                     ) : (
//                       hotels.map((hotel, index) => (
//                         <tr
//                           key={index}
//                           className={
//                             index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                           }
//                         >
//                           <td className="border-2 border-gray-300 p-3">
//                             {hotel.hotelName}
//                           </td>
//                           <td className="border-2 border-gray-300 p-3">
//                             {hotel.hotelType || "N/A"}
//                           </td>
//                           <td className="border-2 border-gray-300 p-3">
//                             {hotel.starRating || "N/A"}
//                           </td>
//                           <td className="border-2 border-gray-300 p-3">
//                             {hotel.city || "N/A"}
//                           </td>
//                           <td className="border-2 border-gray-300 p-3">
//                             <button
//                               onClick={() => openHotelModalForEdit(index)}
//                               className="px-3 py-1.5 bg-green-700 text-white font-semibold text-sm rounded-md mr-2 hover:bg-green-800 transition-colors"
//                             >
//                               Sửa
//                             </button>
//                             <button
//                               onClick={() => handleHotelDelete(index)}
//                               className="px-3 py-1.5 bg-red-600 text-white font-semibold text-sm rounded-md hover:bg-red-700 transition-colors"
//                             >
//                               Xóa
//                             </button>
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>

//                 {isHotelModalOpen && (
//                   <div
//                     className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center"
//                     role="dialog"
//                     aria-modal="true"
//                     aria-labelledby="hotelModalTitle"
//                     onClick={closeHotelModal}
//                   >
//                     <div
//                       className="bg-white max-w-xl w-full max-h-[70vh] rounded-xl relative flex flex-col"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       <div className="p-6 flex-shrink-0">
//                         <button
//                           onClick={closeHotelModal}
//                           className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-gray-800"
//                           aria-label="Close modal"
//                         >
//                           ×
//                         </button>
//                         <h3
//                           id="hotelModalTitle"
//                           className="text-lg font-bold mb-4"
//                         >
//                           {editingHotelIndex >= 0
//                             ? `Edit Hotel ${hotels[editingHotelIndex].hotelName}`
//                             : "Add New Hotel"}
//                         </h3>
//                       </div>
//                       <div className="flex-1 overflow-y-auto px-6">
//                         <form onSubmit={handleHotelFormSubmit}>
//                           <fieldset className="mb-4">
//                             <legend className="font-bold text-base mb-2">
//                               Basic Information
//                             </legend>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="hotelName"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Hotel Name{" "}
//                                 <span className="text-red-600">*</span>
//                               </label>
//                               <input
//                                 type="text"
//                                 id="hotelName"
//                                 name="hotelName"
//                                 value={hotelForm.hotelName}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     hotelName: e.target.value,
//                                   })
//                                 }
//                                 required
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="description"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Description
//                               </label>
//                               <textarea
//                                 id="description"
//                                 name="description"
//                                 rows={4}
//                                 value={hotelForm.description}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     description: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none resize-y min-h-[80px] transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="starRating"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Star Rating
//                               </label>
//                               <select
//                                 id="starRating"
//                                 name="starRating"
//                                 value={hotelForm.starRating}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     starRating: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               >
//                                 <option value="">Select rating</option>
//                                 <option value="1">1 Star</option>
//                                 <option value="2">2 Stars</option>
//                                 <option value="3">3 Stars</option>
//                                 <option value="4">4 Stars</option>
//                                 <option value="5">5 Stars</option>
//                               </select>
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="hotelType"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Type
//                               </label>
//                               <select
//                                 id="hotelType"
//                                 name="hotelType"
//                                 value={hotelForm.hotelType}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     hotelType: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               >
//                                 <option value="">Select type</option>
//                                 <option value="Hotel">Hotel</option>
//                                 <option value="Resort">Resort</option>
//                                 <option value="Guesthouse">Guesthouse</option>
//                               </select>
//                             </div>
//                           </fieldset>

//                           <fieldset className="mb-4">
//                             <legend className="font-bold text-base mb-2">
//                               Location
//                             </legend>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="address"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Address
//                               </label>
//                               <input
//                                 type="text"
//                                 id="address"
//                                 name="address"
//                                 value={hotelForm.address}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     address: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="city"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 City
//                               </label>
//                               <input
//                                 type="text"
//                                 id="city"
//                                 name="city"
//                                 value={hotelForm.city}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     city: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="country"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Country
//                               </label>
//                               <input
//                                 type="text"
//                                 id="country"
//                                 name="country"
//                                 value={hotelForm.country}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     country: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="zipCode"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 ZIP Code
//                               </label>
//                               <input
//                                 type="text"
//                                 id="zipCode"
//                                 name="zipCode"
//                                 value={hotelForm.zipCode}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     zipCode: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div
//                               className="w-full h-64 bg-green-100 rounded-lg flex items-center justify-center text-green-800 font-bold text-base mb-4"
//                               aria-label="Map Location Placeholder"
//                             >
//                               [Map Integration Placeholder]
//                               <br />
//                               Pin location of your hotel here
//                             </div>
//                           </fieldset>

//                           <fieldset className="mb-4">
//                             <legend className="font-bold text-base mb-2">
//                               Contact Details
//                             </legend>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="phone"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Phone Number
//                               </label>
//                               <input
//                                 type="text"
//                                 id="phone"
//                                 name="phone"
//                                 value={hotelForm.phone}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     phone: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="email"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Email
//                               </label>
//                               <input
//                                 type="email"
//                                 id="email"
//                                 name="email"
//                                 value={hotelForm.email}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     email: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="website"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Website
//                               </label>
//                               <input
//                                 type="url"
//                                 id="website"
//                                 name="website"
//                                 placeholder="https://example.com"
//                                 value={hotelForm.website}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     website: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="socialMedia"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Social Media Links
//                               </label>
//                               <input
//                                 type="text"
//                                 id="socialMedia"
//                                 name="socialMedia"
//                                 placeholder="Facebook, Instagram, Twitter URLs"
//                                 value={hotelForm.socialMedia}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     socialMedia: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                           </fieldset>

//                           <fieldset className="mb-4">
//                             <legend className="font-bold text-base mb-2">
//                               Amenities
//                             </legend>
//                             <div className="flex flex-wrap gap-3">
//                               {[
//                                 "Wi-Fi",
//                                 "Pool",
//                                 "Parking",
//                                 "Breakfast",
//                                 "Gym",
//                                 "Spa",
//                                 "Pets Allowed",
//                               ].map((amenity) => (
//                                 <label
//                                   key={amenity}
//                                   className="flex items-center cursor-pointer"
//                                 >
//                                   <input
//                                     type="checkbox"
//                                     name="amenities"
//                                     value={amenity}
//                                     checked={hotelForm.amenities.includes(
//                                       amenity
//                                     )}
//                                     onChange={() =>
//                                       handleAmenityChange(amenity)
//                                     }
//                                     className="mr-2"
//                                   />
//                                   {amenity}
//                                 </label>
//                               ))}
//                             </div>
//                           </fieldset>

//                           <fieldset className="mb-4">
//                             <legend className="font-bold text-base mb-2">
//                               Policies
//                             </legend>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="checkinTime"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Check-in Time
//                               </label>
//                               <input
//                                 type="text"
//                                 id="checkinTime"
//                                 name="checkinTime"
//                                 placeholder="e.g., 2:00 PM"
//                                 value={hotelForm.checkinTime}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     checkinTime: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="checkoutTime"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Check-out Time
//                               </label>
//                               <input
//                                 type="text"
//                                 id="checkoutTime"
//                                 name="checkoutTime"
//                                 placeholder="e.g., 11:00 AM"
//                                 value={hotelForm.checkoutTime}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     checkoutTime: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="cancellationPolicy"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 Cancellation Policy
//                               </label>
//                               <textarea
//                                 id="cancellationPolicy"
//                                 name="cancellationPolicy"
//                                 rows={3}
//                                 placeholder="e.g., Full refund 48hrs before check-in"
//                                 value={hotelForm.cancellationPolicy}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     cancellationPolicy: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none resize-y min-h-[80px] transition-colors"
//                               />
//                             </div>
//                             <div className="mb-4">
//                               <label
//                                 htmlFor="houseRules"
//                                 className="block font-semibold text-sm text-gray-700 mb-1"
//                               >
//                                 House Rules
//                               </label>
//                               <textarea
//                                 id="houseRules"
//                                 name="houseRules"
//                                 rows={3}
//                                 placeholder="e.g., No smoking, No pets"
//                                 value={hotelForm.houseRules}
//                                 onChange={(e) =>
//                                   setHotelForm({
//                                     ...hotelForm,
//                                     houseRules: e.target.value,
//                                   })
//                                 }
//                                 className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none resize-y min-h-[80px] transition-colors"
//                               />
//                             </div>
//                           </fieldset>
//                         </form>
//                       </div>
//                       <div className="p-6 flex-shrink-0 border-t border-gray-200">
//                         <div className="flex space-x-3">
//                           <button
//                             onClick={handleHotelFormSubmit}
//                             className="px-5 py-3 bg-green-800 text-white font-bold text-base rounded-md hover:bg-green-900 transition-colors"
//                           >
//                             Save and Continue
//                           </button>
//                           <button
//                             onClick={closeHotelModal}
//                             className="px-5 py-3 bg-gray-500 text-white font-bold text-base rounded-md hover:bg-gray-600 transition-colors"
//                           >
//                             Cancel
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>

//           <div
//             id="hoRooms"
//             className={`tab-content ${
//               activeTab === "hoRooms" ? "block" : "hidden"
//             } animate-fadeIn`}
//             role="tabpanel"
//             aria-labelledby="tab-hoRooms"
//           >
//             <h2 className="text-xl font-bold mb-4">Quản lý thông tin phòng</h2>
//             <button
//               onClick={openRoomModal}
//               className="mb-4 px-5 py-3 bg-green-800 text-white font-bold text-base rounded-md shadow-md hover:bg-green-900 transition-colors"
//             >
//               Thêm phòng mới
//             </button>
//             <table className="w-full border-collapse mb-8 text-sm">
//               <thead>
//                 <tr>
//                   <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                     Số phòng
//                   </th>
//                   <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                     Loại
//                   </th>
//                   <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                     Số giường
//                   </th>
//                   <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                     Giá / đêm
//                   </th>
//                   <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
//                     Hành động
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {rooms.map((room, index) => (
//                   <tr
//                     key={index}
//                     className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
//                   >
//                     <td className="border-2 border-gray-300 p-3">
//                       {room.roomNumber}
//                     </td>
//                     <td className="border-2 border-gray-300 p-3">
//                       {room.roomType}
//                     </td>
//                     <td className="border-2 border-gray-300 p-3">
//                       {room.beds}
//                     </td>
//                     <td className="border-2 border-gray-300 p-3">
//                       ${room.price.toFixed(2)}
//                     </td>
//                     <td className="border-2 border-gray-300 p-3">
//                       <button
//                         onClick={() => openRoomModalForEdit(index)}
//                         className="px-3 py-1.5 bg-green-700 text-white font-semibold text-sm rounded-md mr-2 hover:bg-green-800 transition-colors"
//                       >
//                         Sửa
//                       </button>
//                       <button
//                         onClick={() => handleRoomDelete(index)}
//                         className="px-3 py-1.5 bg-red-600 text-white font-semibold text-sm rounded-md hover:bg-red-700 transition-colors"
//                       >
//                         Xóa
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             {isRoomModalOpen && (
//               <div
//                 className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center"
//                 role="dialog"
//                 aria-modal="true"
//                 aria-labelledby="roomModalTitle"
//                 onClick={closeRoomModal}
//               >
//                 <div
//                   className="bg-white max-w-md w-full p-6 rounded-xl relative"
//                   onClick={(e) => e.stopPropagation()}
//                 >
//                   <h3 id="roomModalTitle" className="text-lg font-bold mb-4">
//                     {editingRoomIndex >= 0
//                       ? `Edit Room ${rooms[editingRoomIndex].roomNumber}`
//                       : "Add New Room"}
//                   </h3>
//                   <form onSubmit={handleRoomFormSubmit}>
//                     <div className="mb-5">
//                       <label
//                         htmlFor="roomNumber"
//                         className="block font-semibold text-sm text-gray-700 mb-1.5"
//                       >
//                         Room Number
//                       </label>
//                       <input
//                         type="text"
//                         id="roomNumber"
//                         name="roomNumber"
//                         value={roomForm.roomNumber}
//                         onChange={(e) =>
//                           setRoomForm({
//                             ...roomForm,
//                             roomNumber: e.target.value,
//                           })
//                         }
//                         required
//                         className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                       />
//                     </div>
//                     <div className="mb-5">
//                       <label
//                         htmlFor="roomType"
//                         className="block font-semibold text-sm text-gray-700 mb-1.5"
//                       >
//                         Room Type
//                       </label>
//                       <select
//                         id="roomType"
//                         name="roomType"
//                         value={roomForm.roomType}
//                         onChange={(e) =>
//                           setRoomForm({ ...roomForm, roomType: e.target.value })
//                         }
//                         required
//                         className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                       >
//                         <option value="" disabled>
//                           Select type
//                         </option>
//                         <option value="Single">Single</option>
//                         <option value="Double">Double</option>
//                         <option value="Suite">Suite</option>
//                         <option value="Deluxe">Deluxe</option>
//                       </select>
//                     </div>
//                     <div className="mb-5">
//                       <label
//                         htmlFor="roomBeds"
//                         className="block font-semibold text-sm text-gray-700 mb-1.5"
//                       >
//                         Beds
//                       </label>
//                       <input
//                         type="number"
//                         id="roomBeds"
//                         name="roomBeds"
//                         value={roomForm.beds}
//                         onChange={(e) =>
//                           setRoomForm({ ...roomForm, beds: e.target.value })
//                         }
//                         min="1"
//                         required
//                         className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                       />
//                     </div>
//                     <div className="mb-5">
//                       <label
//                         htmlFor="roomPrice"
//                         className="block font-semibold text-sm text-gray-700 mb-1.5"
//                       >
//                         Price per Night ($)
//                       </label>
//                       <input
//                         type="number"
//                         id="roomPrice"
//                         name="roomPrice"
//                         value={roomForm.price}
//                         onChange={(e) =>
//                           setRoomForm({ ...roomForm, price: e.target.value })
//                         }
//                         min="1"
//                         step="0.01"
//                         required
//                         className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
//                       />
//                     </div>
//                     <div className="flex space-x-3">
//                       <button
//                         type="submit"
//                         className="px-5 py-3 bg-green-800 text-white font-bold text-base rounded-md shadow-md hover:bg-green-900 transition-colors"
//                       >
//                         {editingRoomIndex >= 0 ? "Save Changes" : "Add Room"}
//                       </button>
//                       <button
//                         type="button"
//                         onClick={closeRoomModal}
//                         className="px-5 py-3 bg-gray-500 text-white font-bold text-base rounded-md hover:bg-gray-600 transition-colors"
//                       >
//                         Cancel
//                       </button>
//                     </div>
//                   </form>
//                 </div>
//               </div>
//             )}
//           </div>

//           <div
//             id="hoBookings"
//             className={`tab-content ${
//               activeTab === "hoBookings" ? "block" : "hidden"
//             } animate-fadeIn`}
//             role="tabpanel"
//             aria-labelledby="tab-hoBookings"
//           >
//             <h2 className="text-xl font-bold mb-4">Manage Booking Orders</h2>
//             <div className="max-w-4xl">
//               {hoBookings.map((booking) => (
//                 <div
//                   key={booking.id}
//                   className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 mb-4"
//                 >
//                   <div className="font-bold text-base text-green-800 mb-2">
//                     Booking ID: {booking.id} - {booking.guestName}
//                   </div>
//                   <div className="text-sm text-gray-700">
//                     Room: {booking.roomNumber}
//                   </div>
//                   <div className="text-sm text-gray-700">
//                     Check-in: {booking.checkIn}
//                   </div>
//                   <div className="text-sm text-gray-700">
//                     Check-out: {booking.checkOut}
//                   </div>
//                   <div className="mt-2 font-semibold text-green-700">
//                     {booking.status}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div
//             id="hoReports"
//             className={`tab-content ${
//               activeTab === "hoReports" ? "block" : "hidden"
//             } animate-fadeIn`}
//             role="tabpanel"
//             aria-labelledby="tab-hoReports"
//           >
//             <h2 className="text-xl font-bold mb-4">
//               Revenue and Booking Reports
//             </h2>
//             <div
//               className="w-full h-64 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center text-white text-lg mb-5"
//               aria-label="Revenue over last 12 months chart"
//             >
//               Revenue Chart Placeholder
//             </div>
//             <div
//               className="w-full h-64 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center text-white text-lg mb-5"
//               aria-label="Booking count over last 12 months chart"
//             >
//               Booking Count Chart Placeholder
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default HotelOwner;

"use client"; // Đánh dấu component là Client Component vì sử dụng useEffect và useState

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
// import { auth } from "../../utils/firebase";
// import { onAuthStateChanged, User } from "firebase/auth";
import { useAuth } from "@/app/context/AuthContext";
import Header from "@/app/components/Header";

// Định nghĩa kiểu dữ liệu
interface HotelForm {
  hotelName: string;
  description: string;
  starRating: string;
  hotelType: string;
  address: string;
  city: string;
  country: string;
  zipCode: string;
  phone: string;
  email: string;
  website: string;
  socialMedia: string;
  amenities: string[];
  checkinTime: string;
  checkoutTime: string;
  cancellationPolicy: string;
  houseRules: string;
}

interface Room {
  roomNumber: string;
  roomType: string;
  beds: number;
  price: number;
}

interface RoomForm {
  roomNumber: string;
  roomType: string;
  beds: string;
  price: string;
}

interface Booking {
  id: string;
  guestName: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  status: string;
}

const HotelOwner = () => {
  // const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<
    "hoUploadHotel" | "hoRooms" | "hoBookings" | "hoReports"
  >("hoUploadHotel");
  const [hotels, setHotels] = useState<HotelForm[]>([]);
  const [editingHotelIndex, setEditingHotelIndex] = useState<number>(-1);
  const [isAddingHotel, setIsAddingHotel] = useState<boolean>(false); // Thay thế isHotelModalOpen
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [hotelForm, setHotelForm] = useState<HotelForm>({
    hotelName: "",
    description: "",
    starRating: "",
    hotelType: "",
    address: "",
    city: "",
    country: "",
    zipCode: "",
    phone: "",
    email: "",
    website: "",
    socialMedia: "",
    amenities: [],
    checkinTime: "",
    checkoutTime: "",
    cancellationPolicy: "",
    houseRules: "",
  });
  const [rooms, setRooms] = useState<Room[]>([
    { roomNumber: "101", roomType: "Đơn", beds: 1, price: 50 },
    { roomNumber: "102", roomType: "Đôi", beds: 2, price: 75 },
    { roomNumber: "201", roomType: "Suite", beds: 3, price: 150 },
  ]);
  const [editingRoomIndex, setEditingRoomIndex] = useState<number>(-1);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState<boolean>(false);
  const [roomForm, setRoomForm] = useState<RoomForm>({
    roomNumber: "",
    roomType: "",
    beds: "",
    price: "",
  });
  const [hoBookings] = useState<Booking[]>([
    {
      id: "B001",
      guestName: "Alice Johnson",
      roomNumber: "101",
      checkIn: "2024-07-01",
      checkOut: "2024-07-05",
      status: "Confirmed",
    },
    {
      id: "B002",
      guestName: "Bob Smith",
      roomNumber: "201",
      checkIn: "2024-07-03",
      checkOut: "2024-07-07",
      status: "Checked-In",
    },
  ]);
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading } = useAuth();

  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  //     if (!currentUser) {
  //       router.push(
  //         `/login?from=${encodeURIComponent(
  //           pathname || "/profile/hotel-owner"
  //         )}`
  //       );
  //     } else {
  //       setUser(currentUser);
  //     }
  //   });
  //   return () => unsubscribe();
  // }, [router, pathname]);

  useEffect(() => {
    if (!loading && !user) {
      router.push(
        `/login?from=${encodeURIComponent(pathname || "/profile/hotel-owner")}`
      );
    }
  }, [user, loading, router, pathname]);

  const handleTabChange = (
    tab: "hoUploadHotel" | "hoRooms" | "hoBookings" | "hoReports"
  ) => {
    setActiveTab(tab);
    if (tab !== "hoUploadHotel") {
      setShowWelcome(false);
    }
    setIsAddingHotel(false); // Quay lại danh sách khi chuyển tab
  };

  const startHotelSetup = () => {
    setShowWelcome(false);
  };

  const openHotelForm = () => {
    setEditingHotelIndex(-1);
    setHotelForm({
      hotelName: "",
      description: "",
      starRating: "",
      hotelType: "",
      address: "",
      city: "",
      country: "",
      zipCode: "",
      phone: "",
      email: "",
      website: "",
      socialMedia: "",
      amenities: [],
      checkinTime: "",
      checkoutTime: "",
      cancellationPolicy: "",
      houseRules: "",
    });
    setIsAddingHotel(true);
  };

  const openHotelFormForEdit = (index: number) => {
    const hotel = hotels[index];
    setEditingHotelIndex(index);
    setHotelForm({
      hotelName: hotel.hotelName,
      description: hotel.description,
      starRating: hotel.starRating,
      hotelType: hotel.hotelType,
      address: hotel.address,
      city: hotel.city,
      country: hotel.country,
      zipCode: hotel.zipCode,
      phone: hotel.phone,
      email: hotel.email,
      website: hotel.website,
      socialMedia: hotel.socialMedia,
      amenities: hotel.amenities,
      checkinTime: hotel.checkinTime,
      checkoutTime: hotel.checkoutTime,
      cancellationPolicy: hotel.cancellationPolicy,
      houseRules: hotel.houseRules,
    });
    setIsAddingHotel(true);
  };

  const closeHotelForm = () => {
    setIsAddingHotel(false);
    setEditingHotelIndex(-1);
  };

  const handleHotelFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { hotelName } = hotelForm;

    if (!hotelName.trim()) {
      alert("Hotel Name is required.");
      return;
    }

    const newHotel = { ...hotelForm };

    if (editingHotelIndex >= 0) {
      const updatedHotels = [...hotels];
      updatedHotels[editingHotelIndex] = newHotel;
      setHotels(updatedHotels);
    } else {
      setHotels([...hotels, newHotel]);
    }

    closeHotelForm();
    alert("Hotel information saved (demo). You can now manage rooms.");
    handleTabChange("hoRooms");
  };

  const handleHotelDelete = (index: number) => {
    if (window.confirm("Are you sure you want to delete this hotel?")) {
      const updatedHotels = hotels.filter((_, i) => i !== index);
      setHotels(updatedHotels);
    }
  };

  const handleAmenityChange = (amenity: string) => {
    const updatedAmenities = hotelForm.amenities.includes(amenity)
      ? hotelForm.amenities.filter((a) => a !== amenity)
      : [...hotelForm.amenities, amenity];
    setHotelForm({ ...hotelForm, amenities: updatedAmenities });
  };

  const openRoomModal = () => {
    setEditingRoomIndex(-1);
    setRoomForm({ roomNumber: "", roomType: "", beds: "", price: "" });
    setIsRoomModalOpen(true);
  };

  const openRoomModalForEdit = (index: number) => {
    const room = rooms[index];
    setEditingRoomIndex(index);
    setRoomForm({
      roomNumber: room.roomNumber,
      roomType: room.roomType,
      beds: room.beds.toString(),
      price: room.price.toString(),
    });
    setIsRoomModalOpen(true);
  };

  const closeRoomModal = () => {
    setIsRoomModalOpen(false);
    setEditingRoomIndex(-1);
  };

  const handleRoomFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { roomNumber, roomType, beds, price } = roomForm;

    if (!roomNumber || !roomType || !beds || !price) {
      alert("Please fill in all room details correctly.");
      return;
    }

    const newRoom: Room = {
      roomNumber,
      roomType,
      beds: parseInt(beds),
      price: parseFloat(price),
    };

    if (editingRoomIndex >= 0) {
      const updatedRooms = [...rooms];
      updatedRooms[editingRoomIndex] = newRoom;
      setRooms(updatedRooms);
    } else {
      if (rooms.some((r) => r.roomNumber === roomNumber)) {
        alert("Room number already exists.");
        return;
      }
      setRooms([...rooms, newRoom]);
    }

    closeRoomModal();
  };

  const handleRoomDelete = (index: number) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      const updatedRooms = rooms.filter((_, i) => i !== index);
      setRooms(updatedRooms);
    }
  };

  // if (!user) {
  //   return <div>Loading...</div>;
  // }

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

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
                className="flex items-center gap-3 px-4 py-3 text-sm text-green-700 bg-green-50 rounded-lg"
              >
                <i className="fas fa-hotel text-xs"></i>
                Quản lý nơi lưu trú
              </Link>
            </li>
            <li>
              <Link
                href="/profile/guest-user"
                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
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
            aria-label="Hotel Owner Sections"
          >
            <button
              className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
                activeTab === "hoUploadHotel"
                  ? "text-green-800 border-green-800"
                  : "border-transparent"
              } hover:text-green-700 transition-colors`}
              role="tab"
              aria-selected={activeTab === "hoUploadHotel"}
              aria-controls="hoUploadHotel"
              onClick={() => handleTabChange("hoUploadHotel")}
            >
              Tải lên khách sạn
            </button>
            <button
              className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
                activeTab === "hoRooms"
                  ? "text-green-800 border-green-800"
                  : "border-transparent"
              } hover:text-green-700 transition-colors`}
              role="tab"
              aria-selected={activeTab === "hoRooms"}
              aria-controls="hoRooms"
              onClick={() => handleTabChange("hoRooms")}
            >
              Thông tin phòng
            </button>
            <button
              className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
                activeTab === "hoBookings"
                  ? "text-green-800 border-green-800"
                  : "border-transparent"
              } hover:text-green-700 transition-colors`}
              role="tab"
              aria-selected={activeTab === "hoBookings"}
              aria-controls="hoBookings"
              onClick={() => handleTabChange("hoBookings")}
            >
              Đơn đặt phòng
            </button>
            <button
              className={`px-7 py-3 font-semibold text-base text-gray-600 border-b-2 ${
                activeTab === "hoReports"
                  ? "text-green-800 border-green-800"
                  : "border-transparent"
              } hover:text-green-700 transition-colors`}
              role="tab"
              aria-selected={activeTab === "hoReports"}
              aria-controls="hoReports"
              onClick={() => handleTabChange("hoReports")}
            >
              Báo cáo
            </button>
          </nav>

          <div
            id="hoUploadHotel"
            className={`tab-content ${
              activeTab === "hoUploadHotel" ? "block" : "hidden"
            } animate-fadeIn`}
            role="tabpanel"
            aria-labelledby="tab-hoUploadHotel"
          >
            {showWelcome ? (
              <div className="text-center mt-12 p-6 border-2 border-dashed border-green-800 rounded-lg text-green-800">
                <h2 className="text-xl font-bold mb-4">
                  Chào mừng! Hãy thiết lập hồ sơ cho khách sạn hoặc khu nghỉ
                  dưỡng của bạn.
                </h2>
                <p className="mb-4">
                  Để bắt đầu, vui lòng tải lên thông tin về khách sạn hoặc khu
                  nghỉ dưỡng của bạn, bao gồm vị trí và chi tiết phòng.
                </p>
                <button
                  onClick={startHotelSetup}
                  className="bg-green-800 text-white font-bold text-base px-6 py-3 rounded-lg hover:bg-green-900 transition-colors"
                >
                  Bắt đầu
                </button>
              </div>
            ) : isAddingHotel ? (
              // Form phẳng thay thế modal
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-bold mb-4">
                  {editingHotelIndex >= 0
                    ? `Edit Hotel ${hotels[editingHotelIndex].hotelName}`
                    : "Add New Hotel"}
                </h3>
                <form onSubmit={handleHotelFormSubmit}>
                  <fieldset className="mb-4">
                    <legend className="font-bold text-base mb-2">
                      Basic Information
                    </legend>
                    <div className="mb-4">
                      <label
                        htmlFor="hotelName"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Hotel Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="hotelName"
                        name="hotelName"
                        value={hotelForm.hotelName}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            hotelName: e.target.value,
                          })
                        }
                        required
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="description"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Description
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        rows={4}
                        value={hotelForm.description}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            description: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none resize-y min-h-[80px] transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="starRating"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Star Rating
                      </label>
                      <select
                        id="starRating"
                        name="starRating"
                        value={hotelForm.starRating}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            starRating: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      >
                        <option value="">Select rating</option>
                        <option value="1">1 Star</option>
                        <option value="2">2 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="5">5 Stars</option>
                      </select>
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="hotelType"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Type
                      </label>
                      <select
                        id="hotelType"
                        name="hotelType"
                        value={hotelForm.hotelType}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            hotelType: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      >
                        <option value="">Select type</option>
                        <option value="Hotel">Hotel</option>
                        <option value="Resort">Resort</option>
                        <option value="Guesthouse">Guesthouse</option>
                      </select>
                    </div>
                  </fieldset>

                  <fieldset className="mb-4">
                    <legend className="font-bold text-base mb-2">
                      Location
                    </legend>
                    <div className="mb-4">
                      <label
                        htmlFor="address"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Address
                      </label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={hotelForm.address}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            address: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="city"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={hotelForm.city}
                        onChange={(e) =>
                          setHotelForm({ ...hotelForm, city: e.target.value })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="country"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Country
                      </label>
                      <input
                        type="text"
                        id="country"
                        name="country"
                        value={hotelForm.country}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            country: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="zipCode"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        value={hotelForm.zipCode}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            zipCode: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div
                      className="w-full h-64 bg-green-100 rounded-lg flex items-center justify-center text-green-800 font-bold text-base mb-4"
                      aria-label="Map Location Placeholder"
                    >
                      [Map Integration Placeholder]
                      <br />
                      Pin location of your hotel here
                    </div>
                  </fieldset>

                  <fieldset className="mb-4">
                    <legend className="font-bold text-base mb-2">
                      Contact Details
                    </legend>
                    <div className="mb-4">
                      <label
                        htmlFor="phone"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Phone Number
                      </label>
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        value={hotelForm.phone}
                        onChange={(e) =>
                          setHotelForm({ ...hotelForm, phone: e.target.value })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="email"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={hotelForm.email}
                        onChange={(e) =>
                          setHotelForm({ ...hotelForm, email: e.target.value })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="website"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Website
                      </label>
                      <input
                        type="url"
                        id="website"
                        name="website"
                        placeholder="https://example.com"
                        value={hotelForm.website}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            website: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="socialMedia"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Social Media Links
                      </label>
                      <input
                        type="text"
                        id="socialMedia"
                        name="socialMedia"
                        placeholder="Facebook, Instagram, Twitter URLs"
                        value={hotelForm.socialMedia}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            socialMedia: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                  </fieldset>

                  <fieldset className="mb-4">
                    <legend className="font-bold text-base mb-2">
                      Amenities
                    </legend>
                    <div className="flex flex-wrap gap-3">
                      {[
                        "Wi-Fi",
                        "Pool",
                        "Parking",
                        "Breakfast",
                        "Gym",
                        "Spa",
                        "Pets Allowed",
                      ].map((amenity) => (
                        <label
                          key={amenity}
                          className="flex items-center cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            name="amenities"
                            value={amenity}
                            checked={hotelForm.amenities.includes(amenity)}
                            onChange={() => handleAmenityChange(amenity)}
                            className="mr-2"
                          />
                          {amenity}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="mb-4">
                    <legend className="font-bold text-base mb-2">
                      Policies
                    </legend>
                    <div className="mb-4">
                      <label
                        htmlFor="checkinTime"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Check-in Time
                      </label>
                      <input
                        type="text"
                        id="checkinTime"
                        name="checkinTime"
                        placeholder="e.g., 2:00 PM"
                        value={hotelForm.checkinTime}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            checkinTime: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="checkoutTime"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Check-out Time
                      </label>
                      <input
                        type="text"
                        id="checkoutTime"
                        name="checkoutTime"
                        placeholder="e.g., 11:00 AM"
                        value={hotelForm.checkoutTime}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            checkoutTime: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="cancellationPolicy"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        Cancellation Policy
                      </label>
                      <textarea
                        id="cancellationPolicy"
                        name="cancellationPolicy"
                        rows={3}
                        placeholder="e.g., Full refund 48hrs before check-in"
                        value={hotelForm.cancellationPolicy}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            cancellationPolicy: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none resize-y min-h-[80px] transition-colors"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="houseRules"
                        className="block font-semibold text-sm text-gray-700 mb-1"
                      >
                        House Rules
                      </label>
                      <textarea
                        id="houseRules"
                        name="houseRules"
                        rows={3}
                        placeholder="e.g., No smoking, No pets"
                        value={hotelForm.houseRules}
                        onChange={(e) =>
                          setHotelForm({
                            ...hotelForm,
                            houseRules: e.target.value,
                          })
                        }
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none resize-y min-h-[80px] transition-colors"
                      />
                    </div>
                  </fieldset>

                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="px-5 py-3 bg-green-800 text-white font-bold text-base rounded-md shadow-md hover:bg-green-900 transition-colors"
                    >
                      Save and Continue
                    </button>
                    <button
                      type="button"
                      onClick={closeHotelForm}
                      className="px-5 py-3 bg-gray-500 text-white font-bold text-base rounded-md hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold mb-4">
                  Thông tin khách sạn/khu nghỉ dưỡng
                </h2>
                <button
                  onClick={openHotelForm}
                  className="mb-4 px-5 py-3 bg-green-800 text-white font-bold text-base rounded-md hover:bg-green-900 transition-colors"
                >
                  Thêm khách sạn mới
                </button>
                <table className="w-full border-collapse mb-8 text-sm">
                  <thead>
                    <tr>
                      <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                        Tên khách sạn
                      </th>
                      <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                        Loại
                      </th>
                      <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                        Xếp hạng sao
                      </th>
                      <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                        Thành phố
                      </th>
                      <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                        Hành động
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {hotels.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="text-center p-3 text-gray-600"
                        >
                          Chưa có khách sạn nào được thêm.
                        </td>
                      </tr>
                    ) : (
                      hotels.map((hotel, index) => (
                        <tr
                          key={index}
                          className={
                            index % 2 === 0 ? "bg-gray-50" : "bg-white"
                          }
                        >
                          <td className="border-2 border-gray-300 p-3">
                            {hotel.hotelName}
                          </td>
                          <td className="border-2 border-gray-300 p-3">
                            {hotel.hotelType || "N/A"}
                          </td>
                          <td className="border-2 border-gray-300 p-3">
                            {hotel.starRating || "N/A"}
                          </td>
                          <td className="border-2 border-gray-300 p-3">
                            {hotel.city || "N/A"}
                          </td>
                          <td className="border-2 border-gray-300 p-3">
                            <button
                              onClick={() => openHotelFormForEdit(index)}
                              className="px-3 py-1.5 bg-green-700 text-white font-semibold text-sm rounded-md mr-2 hover:bg-green-800 transition-colors"
                            >
                              Sửa
                            </button>
                            <button
                              onClick={() => handleHotelDelete(index)}
                              className="px-3 py-1.5 bg-red-600 text-white font-semibold text-sm rounded-md hover:bg-red-700 transition-colors"
                            >
                              Xóa
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </>
            )}
          </div>

          <div
            id="hoRooms"
            className={`tab-content ${
              activeTab === "hoRooms" ? "block" : "hidden"
            } animate-fadeIn`}
            role="tabpanel"
            aria-labelledby="tab-hoRooms"
          >
            <h2 className="text-xl font-bold mb-4">Quản lý thông tin phòng</h2>
            <button
              onClick={openRoomModal}
              className="mb-4 px-5 py-3 bg-green-800 text-white font-bold text-base rounded-md shadow-md hover:bg-green-900 transition-colors"
            >
              Thêm phòng mới
            </button>
            <table className="w-full border-collapse mb-8 text-sm">
              <thead>
                <tr>
                  <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                    Số phòng
                  </th>
                  <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                    Loại
                  </th>
                  <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                    Số giường
                  </th>
                  <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                    Giá / đêm
                  </th>
                  <th className="border-2 border-gray-300 p-3 text-left bg-gray-100 font-bold">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="border-2 border-gray-300 p-3">
                      {room.roomNumber}
                    </td>
                    <td className="border-2 border-gray-300 p-3">
                      {room.roomType}
                    </td>
                    <td className="border-2 border-gray-300 p-3">
                      {room.beds}
                    </td>
                    <td className="border-2 border-gray-300 p-3">
                      ${room.price.toFixed(2)}
                    </td>
                    <td className="border-2 border-gray-300 p-3">
                      <button
                        onClick={() => openRoomModalForEdit(index)}
                        className="px-3 py-1.5 bg-green-700 text-white font-semibold text-sm rounded-md mr-2 hover:bg-green-800 transition-colors"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleRoomDelete(index)}
                        className="px-3 py-1.5 bg-red-600 text-white font-semibold text-sm rounded-md hover:bg-red-700 transition-colors"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {isRoomModalOpen && (
              <div
                className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center"
                role="dialog"
                aria-modal="true"
                aria-labelledby="roomModalTitle"
                onClick={closeRoomModal}
              >
                <div
                  className="bg-white max-w-md w-full p-6 rounded-xl relative"
                  onClick={(e) => e.stopPropagation()}
                >
                  <h3 id="roomModalTitle" className="text-lg font-bold mb-4">
                    {editingRoomIndex >= 0
                      ? `Edit Room ${rooms[editingRoomIndex].roomNumber}`
                      : "Add New Room"}
                  </h3>
                  <form onSubmit={handleRoomFormSubmit}>
                    <div className="mb-5">
                      <label
                        htmlFor="roomNumber"
                        className="block font-semibold text-sm text-gray-700 mb-1.5"
                      >
                        Room Number
                      </label>
                      <input
                        type="text"
                        id="roomNumber"
                        name="roomNumber"
                        value={roomForm.roomNumber}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            roomNumber: e.target.value,
                          })
                        }
                        required
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-5">
                      <label
                        htmlFor="roomType"
                        className="block font-semibold text-sm text-gray-700 mb-1.5"
                      >
                        Room Type
                      </label>
                      <select
                        id="roomType"
                        name="roomType"
                        value={roomForm.roomType}
                        onChange={(e) =>
                          setRoomForm({ ...roomForm, roomType: e.target.value })
                        }
                        required
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      >
                        <option value="" disabled>
                          Select type
                        </option>
                        <option value="Single">Single</option>
                        <option value="Double">Double</option>
                        <option value="Suite">Suite</option>
                        <option value="Deluxe">Deluxe</option>
                      </select>
                    </div>
                    <div className="mb-5">
                      <label
                        htmlFor="roomBeds"
                        className="block font-semibold text-sm text-gray-700 mb-1.5"
                      >
                        Beds
                      </label>
                      <input
                        type="number"
                        id="roomBeds"
                        name="roomBeds"
                        value={roomForm.beds}
                        onChange={(e) =>
                          setRoomForm({ ...roomForm, beds: e.target.value })
                        }
                        min="1"
                        required
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="mb-5">
                      <label
                        htmlFor="roomPrice"
                        className="block font-semibold text-sm text-gray-700 mb-1.5"
                      >
                        Price per Night ($)
                      </label>
                      <input
                        type="number"
                        id="roomPrice"
                        name="roomPrice"
                        value={roomForm.price}
                        onChange={(e) =>
                          setRoomForm({ ...roomForm, price: e.target.value })
                        }
                        min="1"
                        step="0.01"
                        required
                        className="w-full p-2.5 text-base border-2 border-gray-300 rounded-md focus:border-green-800 focus:shadow-md focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="flex space-x-3">
                      <button
                        type="submit"
                        className="px-5 py-3 bg-green-800 text-white font-bold text-base rounded-md shadow-md hover:bg-green-900 transition-colors"
                      >
                        {editingRoomIndex >= 0 ? "Save Changes" : "Add Room"}
                      </button>
                      <button
                        type="button"
                        onClick={closeRoomModal}
                        className="px-5 py-3 bg-gray-500 text-white font-bold text-base rounded-md hover:bg-gray-600 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>

          <div
            id="hoBookings"
            className={`tab-content ${
              activeTab === "hoBookings" ? "block" : "hidden"
            } animate-fadeIn`}
            role="tabpanel"
            aria-labelledby="tab-hoBookings"
          >
            <h2 className="text-xl font-bold mb-4">Manage Booking Orders</h2>
            <div className="max-w-4xl">
              {hoBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 mb-4"
                >
                  <div className="font-bold text-base text-green-800 mb-2">
                    Booking ID: {booking.id} - {booking.guestName}
                  </div>
                  <div className="text-sm text-gray-700">
                    Room: {booking.roomNumber}
                  </div>
                  <div className="text-sm text-gray-700">
                    Check-in: {booking.checkIn}
                  </div>
                  <div className="text-sm text-gray-700">
                    Check-out: {booking.checkOut}
                  </div>
                  <div className="mt-2 font-semibold text-green-700">
                    {booking.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            id="hoReports"
            className={`tab-content ${
              activeTab === "hoReports" ? "block" : "hidden"
            } animate-fadeIn`}
            role="tabpanel"
            aria-labelledby="tab-hoReports"
          >
            <h2 className="text-xl font-bold mb-4">
              Revenue and Booking Reports
            </h2>
            <div
              className="w-full h-64 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center text-white text-lg mb-5"
              aria-label="Revenue over last 12 months chart"
            >
              Revenue Chart Placeholder
            </div>
            <div
              className="w-full h-64 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center text-white text-lg mb-5"
              aria-label="Booking count over last 12 months chart"
            >
              Booking Count Chart Placeholder
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HotelOwner;
