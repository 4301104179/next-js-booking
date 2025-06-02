// "use client"; // Đánh dấu component là Client Component vì sử dụng useEffect và useState

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { useRouter, usePathname } from "next/navigation";
// import Header from "@/app/components/Header";
// import { auth } from "../../utils/firebase";
// import { onAuthStateChanged, User } from "firebase/auth";

// const Profile = () => {
//   const [user, setUser] = useState<User | null>(null);
//   const router = useRouter();
//   const pathname = usePathname();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       if (!currentUser) {
//         router.push(
//           `/login?from=${encodeURIComponent(pathname || "/profile")}`
//         );
//       } else {
//         setUser(currentUser);
//       }
//     });
//     return () => unsubscribe();
//   }, [router, pathname]);

//   if (!user) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="bg-white font-sans text-gray-900">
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
//                 className="flex items-center gap-3 px-4 py-3 text-sm text-green-700 bg-green-50 rounded-lg"
//               >
//                 <i className="fas fa-search text-xs"></i>
//                 Thông tin cá nhân
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/profile/hotel-owner"
//                 className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
//               >
//                 <i className="fas fa-lock text-xs"></i>
//                 Quản lý nơi lưu trú
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/profile/guest-user"
//                 className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
//               >
//                 <i className="fas fa-user-friends text-xs"></i>
//                 Quản lý thông tin thuê
//               </Link>
//             </li>
//           </ul>
//         </nav>

//         {/* Right content */}
//         <section className="flex-1">
//           <h1 className="text-xl font-extrabold mb-1">Thông tin cá nhân</h1>
//           <p className="text-xs text-gray-600 mb-4">
//             Cập nhật thông tin của bạn và tìm hiểu các thông tin này được sử
//             dụng ra sao.
//           </p>

//           <div className="border-t border-gray-200 divide-y divide-gray-200">
//             {/* Tên */}
//             <div className="flex flex-col md:flex-row md:items-center py-3">
//               <div className="w-28 text-sm text-gray-700">Tên</div>
//               <div className="flex-1 text-xs text-gray-600 md:pl-4 md:pr-4">
//                 {user.displayName || "Phạm Minh Tiến"}
//               </div>
//               <button className="text-xs text-green-600 border border-green-600 rounded px-3 py-1 hover:bg-green-50">
//                 Chỉnh sửa
//               </button>
//             </div>

//             {/* Tên hiển thị */}
//             <div className="flex flex-col md:flex-row md:items-center py-3">
//               <div className="w-28 text-sm text-gray-700">Tên hiển thị</div>
//               <div className="flex-1 text-xs text-gray-400 md:pl-4 md:pr-4">
//                 Chọn tên hiển thị
//               </div>
//               <button className="text-xs text-green-600 hover:underline">
//                 Chỉnh sửa
//               </button>
//             </div>

//             {/* Địa chỉ email */}
//             <div className="flex flex-col md:flex-row md:items-start py-3">
//               <div className="w-28 text-sm text-gray-700">Địa chỉ email</div>
//               <div className="flex-1 md:pl-4 md:pr-4 text-xs text-gray-600">
//                 {user.email || "minhtienfreelancer@gmail.com"}
//                 <span className="inline-block ml-2 bg-green-700 text-white text-[9px] font-semibold rounded px-1.5 py-0.5 align-middle">
//                   Xác thực
//                 </span>
//                 <div className="mt-1 text-gray-400">
//                   Đây là địa chỉ email bạn dùng để đăng nhập. Chúng tôi cũng sẽ
//                   gửi các xác nhận đặt chỗ tới địa chỉ này.
//                 </div>
//               </div>
//               <button className="text-xs text-green-600 hover:underline">
//                 Chỉnh sửa
//               </button>
//             </div>

//             {/* Số điện thoại */}
//             <div className="flex flex-col md:flex-row md:items-start py-3">
//               <div className="w-28 text-sm text-gray-700">Số điện thoại</div>
//               <div className="flex-1 md:pl-4 md:pr-4 text-xs text-gray-600">
//                 Thêm số điện thoại của bạn
//                 <div className="mt-1 text-gray-400">
//                   Chỗ nghỉ hoặc địa điểm tham quan bạn đặt sẽ liên lạc với bạn
//                   qua số này nếu cần.
//                 </div>
//               </div>
//               <button className="text-xs text-green-600 hover:underline">
//                 Chỉnh sửa
//               </button>
//             </div>

//             {/* Ngày sinh */}
//             <div className="flex flex-col md:flex-row md:items-center py-3">
//               <div className="w-28 text-sm text-gray-700">Ngày sinh</div>
//               <div className="flex-1 text-xs text-gray-400 md:pl-4 md:pr-4">
//                 Nhập ngày sinh của bạn
//               </div>
//               <button className="text-xs text-green-600 hover:underline">
//                 Chỉnh sửa
//               </button>
//             </div>

//             {/* Quốc tịch */}
//             <div className="flex flex-col md:flex-row md:items-center py-3">
//               <div className="w-28 text-sm text-gray-700">Quốc tịch</div>
//               <div className="flex-1 text-xs text-gray-400 md:pl-4 md:pr-4">
//                 Chọn vùng/quốc gia của bạn
//               </div>
//               <button className="text-xs text-green-600 hover:underline">
//                 Chỉnh sửa
//               </button>
//             </div>

//             {/* Giới tính */}
//             <div className="flex flex-col md:flex-row md:items-center py-3">
//               <div className="w-28 text-sm text-gray-700">Giới tính</div>
//               <div className="flex-1 text-xs text-gray-400 md:pl-4 md:pr-4">
//                 Chọn giới tính
//               </div>
//               <button className="text-xs text-green-600 hover:underline">
//                 Chỉnh sửa
//               </button>
//             </div>

//             {/* Địa chỉ */}
//             <div className="flex flex-col md:flex-row md:items-center py-3">
//               <div className="w-28 text-sm text-gray-700">Địa chỉ</div>
//               <div className="flex-1 text-xs text-gray-400 md:pl-4 md:pr-4">
//                 Nhập địa chỉ
//               </div>
//               <button className="text-xs text-green-600 hover:underline">
//                 Chỉnh sửa
//               </button>
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default Profile;
'use client'; // Đánh dấu là Client Component vì sử dụng useEffect, useState, và useRef

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import Header from '@/app/components/Header';
import { auth } from '../../utils/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheck,
  faTimes,
} from '@fortawesome/free-solid-svg-icons';

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [editingField, setEditingField] = useState<string | null>(null); // Theo dõi field đang chỉnh sửa
  const [formData, setFormData] = useState({
    name: '',
    displayName: '',
    email: '',
    phone: '',
    birthDate: '',
    nationality: '',
    gender: '',
    address: '',
  });

  const router = useRouter();
  const pathname = usePathname();

  // Tạo refs cho các ô input
  const inputRefs = {
    name: useRef<HTMLInputElement>(null),
    displayName: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    birthDate: useRef<HTMLInputElement>(null),
    nationality: useRef<HTMLInputElement>(null),
    gender: useRef<HTMLInputElement>(null),
    address: useRef<HTMLInputElement>(null),
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push(`/login?from=${encodeURIComponent(pathname || '/profile')}`);
      } else {
        setUser(currentUser);
        // Khởi tạo formData với dữ liệu từ user
        setFormData({
          name: currentUser.displayName || 'Phạm Minh Tiến',
          displayName: '',
          email: currentUser.email || 'minhtienfreelancer@gmail.com',
          phone: '',
          birthDate: '',
          nationality: '',
          gender: '',
          address: '',
        });
      }
    });
    return () => unsubscribe();
  }, [router, pathname]);

  // Xử lý khi nhấn "Chỉnh sửa"
  const handleEditClick = (field: string) => {
    setEditingField(field);
    // Focus vào ô input tương ứng
    setTimeout(() => {
      inputRefs[field as keyof typeof inputRefs].current?.focus();
    }, 0);
  };

  // Xử lý khi nhấn "Check" (cập nhật)
  const handleSaveClick = (field: string) => {
    // Ở đây có thể thêm logic lưu dữ liệu, ví dụ: gọi API để cập nhật
    console.log(`Cập nhật ${field}:`, formData[field as keyof typeof formData]);
    setEditingField(null);
  };

  // Xử lý khi nhấn "X" (hủy)
  const handleCancelClick = (field: string) => {
    // Reset dữ liệu về giá trị ban đầu nếu cần
    setFormData((prev) => ({
      ...prev,
      [field]: user?.[field as keyof User] || '',
    }));
    setEditingField(null);
  };

  // Xử lý thay đổi giá trị input
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  // Danh sách các field để render
  const fields = [
    {
      label: 'Tên',
      key: 'name',
      value: formData.name,
      placeholder: 'Phạm Minh Tiến',
    },
    {
      label: 'Tên hiển thị',
      key: 'displayName',
      value: formData.displayName,
      placeholder: 'Chọn tên hiển thị',
    },
    {
      label: 'Địa chỉ email',
      key: 'email',
      value: formData.email,
      placeholder: 'minhtienfreelancer@gmail.com',
      extra: (
        <>
          <span className="inline-block ml-2 bg-green-700 text-white text-[9px] font-semibold rounded px-1.5 py-0.5 align-middle">
            Xác thực
          </span>
          <div className="mt-1 text-gray-400">
            Đây là địa chỉ email bạn dùng để đăng nhập. Chúng tôi cũng sẽ gửi các xác nhận đặt chỗ tới địa chỉ này.
          </div>
        </>
      ),
    },
    {
      label: 'Số điện thoại',
      key: 'phone',
      value: formData.phone,
      placeholder: 'Thêm số điện thoại của bạn',
      extra: (
        <div className="mt-1 text-gray-400">
          Chỗ nghỉ hoặc địa điểm tham quan bạn đặt sẽ liên lạc với bạn qua số này nếu cần.
        </div>
      ),
    },
    {
      label: 'Ngày sinh',
      key: 'birthDate',
      value: formData.birthDate,
      placeholder: 'Nhập ngày sinh của bạn',
    },
    {
      label: 'Quốc tịch',
      key: 'nationality',
      value: formData.nationality,
      placeholder: 'Chọn vùng/quốc gia của bạn',
    },
    {
      label: 'Giới tính',
      key: 'gender',
      value: formData.gender,
      placeholder: 'Chọn giới tính',
    },
    {
      label: 'Địa chỉ',
      key: 'address',
      value: formData.address,
      placeholder: 'Nhập địa chỉ',
    },
  ];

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
                className="flex items-center gap-3 px-4 py-3 text-sm text-green-700 bg-green-50 rounded-lg"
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
                <i className="fas fa-lock text-xs"></i>
                Quản lý nơi lưu trú
              </Link>
            </li>
            <li>
              <Link
                href="/profile/guest-user"
                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                <i className="fas fa-user-friends text-xs"></i>
                Quản lý thông tin thuê
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right content */}
        <section className="flex-1">
          <h1 className="text-xl font-extrabold mb-1">Thông tin cá nhân</h1>
          <p className="text-xs text-gray-600 mb-4">
            Cập nhật thông tin của bạn và tìm hiểu các thông tin này được sử dụng ra sao.
          </p>

          <div className="border-t border-gray-200 divide-y divide-gray-200">
            {fields.map((field) => (
              <div
                key={field.key}
                className="flex flex-col md:flex-row md:items-start py-3"
              >
                <div className="w-28 text-sm text-gray-700">{field.label}</div>
                <div className="flex-1 md:pl-4 md:pr-4 text-xs text-gray-600">
                  {editingField === field.key ? (
                    <input
                      ref={inputRefs[field.key as keyof typeof inputRefs]}
                      type="text"
                      value={formData[field.key as keyof typeof formData]}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      className="text-xs text-gray-600 bg-transparent outline-none"
                      placeholder={field.placeholder}
                    />
                  ) : (
                    <>
                      <div className={field.value ? 'text-gray-600' : 'text-gray-400'}>
                        {field.value || field.placeholder}
                      </div>
                      {field.extra}
                    </>
                  )}
                </div>
                <div>
                  {editingField === field.key ? (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleSaveClick(field.key)}
                        className="text-green-600 hover:text-green-700"
                      >
                        {/* <i className="fas fa-check"></i> */}
                        <FontAwesomeIcon icon={faCheck} />
                      </button>
                      <button
                        onClick={() => handleCancelClick(field.key)}
                        className="text-red-600 hover:text-red-700"
                      >
                        {/* <i className="fas fa-times"></i> */}
                        <FontAwesomeIcon icon={faTimes} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleEditClick(field.key)}
                      className="text-xs text-green-600 hover:underline"
                    >
                      Chỉnh sửa
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;