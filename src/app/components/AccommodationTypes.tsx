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
    title: "Khách sạn",
    img: "https://storage.googleapis.com/a1aa/image/7cbcf0f3-ea29-4827-afb0-583de6ba9441.jpg",
  },
  {
    id: 2,
    title: "Căn hộ",
    img: "https://storage.googleapis.com/a1aa/image/1412abd9-d105-4378-4ab6-423eb0a00bfa.jpg",
  },
  {
    id: 3,
    title: "Resort",
    img: "https://storage.googleapis.com/a1aa/image/96518bf0-9c29-4d36-a36c-80f38e6fbc1e.jpg",
  },
  {
    id: 4,
    title: "B&b",
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
  {
    id: 5,
    title: "B&b",
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
  {
    id: 6,
    title: "B&b",
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
  {
    id: 7,
    title: "B&b",
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
  {
    id: 8,
    title: "B&b",
    img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
  },
];

const AccommodationTypes = () => {
  const limitedItems = accommodationData.slice(0, 6);

  return (
    <section className="max-w-[1200px] mx-auto px-4 mt-14">
      <h2 className="font-semibold text-xl mb-6">
        Các loại chỗ nghỉ mà bạn có thể thích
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

            // 640: {
            //   slidesPerView: 2,
            // },
            // 768: {
            //   slidesPerView: 3,
            // },
            // 1024: {
            //   slidesPerView: 4,
            // },
          }}
        >
          {limitedItems.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
                <Link href={`/apartment/${item.id}`}>
                  <Image
                    width={400}
                    height={200}
                    alt={`${item.title} accommodation`}
                    className="w-full h-36 object-cover rounded-lg"
                    src={item.img}
                  />
                  <p className="mt-3 text-base font-semibold px-1">
                    {item.title}
                  </p>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <style jsx global>
          {`
            .accomodation=swiper {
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
                display: flex !important; /* Đảm bảo hiển thị trên web view */
              }
            }
          `}
        </style>
      </div>
      {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
      {accommodationData.map((item, idx) => (
        <div
          key={idx}
          className="cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
        >
          <Link href={`/apartment/${item.id}`}>
            <Image
              width={400}
              height={200}
              alt={`${item.title} accommodation`}
              className="w-full h-36 object-cover"
              src={item.img}
            />
            <p className="mt-3 text-base font-semibold px-1">{item.title}</p>
          </Link>
        </div>
      ))}
    </div> */}
    </section>
  );
};

export default AccommodationTypes;
