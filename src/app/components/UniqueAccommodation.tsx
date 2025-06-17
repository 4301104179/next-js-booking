"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const accommodationData = [
  {
    id: 1,
    title: "Resort",
    location: "Vũng Tàu, Việt Nam",
    rating: 8.1,
    reviews: 193,
    price: 1150000,
    img: "https://storage.googleapis.com/a1aa/image/7cbcf0f3-ea29-4827-afb0-583de6ba9441.jpg",
  },
  {
    id: 2,
    title: "B&b",
    location: "Đà Lạt, Việt Nam",
    rating: 9.2,
    reviews: 316,
    price: 4576218,
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
  {
    id: 3,
    title: "B&b",
    location: "Vũng Tàu, Việt Nam",
    rating: 8.7,
    reviews: 64,
    price: 434809,
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
  {
    id: 4,
    title: "B&b",
    location: "Đà Lạt, Việt Nam",
    rating: 7.9,
    reviews: 292,
    price: 2110048,
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
  {
    id: 5,
    title: "B&b",
    location: "Vũng Tàu, Việt Nam",
    rating: 8.1,
    reviews: 193,
    price: 1150000,
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
  {
    id: 6,
    title: "B&b",
    location: "Đà Lạt, Việt Nam",
    rating: 9.2,
    reviews: 316,
    price: 4576218,
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
];

const UniqueAccommodation = () => {
  const limitedItems = accommodationData.slice(0, 6);

  return (
    <section className="max-w-[1200px] mx-auto px-4 mt-14">
      <h2 className="font-semibold text-xl mb-6">
        Lưu trú tại các chỗ nghỉ độc đáo hàng đầu
      </h2>
      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={4}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="accommodation-swiper"
          breakpoints={{
            320: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
        >
          {limitedItems.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="relative cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-md transition border border-gray-200">
                <Link href={`/apartment/${item.id}`}>
                  <Image
                    width={400}
                    height={200}
                    alt={`${item.title} accommodation`}
                    className="w-full h-48 object-cover rounded-t-lg"
                    src={item.img}
                  />
                  {/* Nút "heart" */}
                  <button className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md">
                    <svg
                      className="w-5 h-5 text-gray-600 hover:text-red-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                </Link>
                <div className="p-3">
                  <Link href={`/accommodation/${item.id}`}>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">{item.location}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-sm font-medium text-blue-600">
                        {item.rating}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">
                        ({item.reviews} đánh giá)
                      </span>
                    </div>
                    <p className="text-sm text-gray-800 mt-1">
                      <span className="font-semibold">
                        {item.price.toLocaleString("vi-VN")} VND
                      </span>{" "}
                      <span className="text-gray-500 line-through">
                        {Math.round(item.price * 1.2).toLocaleString("vi-VN")} VND
                      </span>
                    </p>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <style jsx global>
          {`
            .accommodation-swiper {
              padding: 10px 0;
            }
            .accommodation-swiper .swiper-button-next,
            .accommodation-swiper .swiper-button-prev {
              color: #003580;
              background-color: #fff;
              width: 40px;
              height: 40px;
              border-radius: 50%;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
              display: flex !important;
            }
            .accommodation-swiper .swiper-button-next:after,
            .accommodation-swiper .swiper-button-prev:after {
              font-size: 20px;
            }
            .accommodation-swiper .swiper-button-next {
              top: 45%;
              right: 0;
            }
            .accommodation-swiper .swiper-button-prev {
              top: 45%;
              left: 0;
            }
            .accommodation-swiper .swiper-pagination-bullet-active {
              background-color: #003580;
            }
            .accommodation-swiper .swiper-pagination {
              bottom: -30px;
            }
            @media (min-width: 1024px) {
              .accommodation-swiper .swiper-button-next,
              .accommodation-swiper .swiper-button-prev {
                display: flex !important;
              }
            }
          `}
        </style>
      </div>
    </section>
  );
};

export default UniqueAccommodation;