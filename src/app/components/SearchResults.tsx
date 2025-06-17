"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

// Hàm giả lập API call (thay bằng API thực tế)
const fetchAccommodations = async (page: number) => {
  // Giả lập delay và dữ liệu
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const baseData = [
    {
      id: 1,
      title: "B&b",
      location: "Đà Lạt, Việt Nam",
      rating: 8.1,
      reviews: 416,
      price: 4576218,
      originalPrice: 5491462,
      img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
    },
    {
      id: 2,
      title: "B&b",
      location: "Vũng Tàu, Việt Nam",
      rating: 7.9,
      reviews: 292,
      price: 2110048,
      originalPrice: 2532058,
      img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
    },
    {
      id: 3,
      title: "B&b",
      location: "Đà Lạt, Việt Nam",
      rating: 9.2,
      reviews: 316,
      price: 434809,
      originalPrice: 521771,
      img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
    },
    {
      id: 4,
      title: "B&b",
      location: "Vũng Tàu, Việt Nam",
      rating: 8.7,
      reviews: 64,
      price: 1150000,
      originalPrice: 1380000,
      img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
    },
    {
      id: 5,
      title: "B&b",
      location: "Đà Lạt, Việt Nam",
      rating: 7.9,
      reviews: 193,
      price: 1500000,
      originalPrice: 1800000,
      img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
    },
    {
      id: 6,
      title: "B&b",
      location: "Vũng Tàu, Việt Nam",
      rating: 8.1,
      reviews: 292,
      price: 210048,
      originalPrice: 252058,
      img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
    },
    {
      id: 7,
      title: "B&b",
      location: "Hà Nội, Việt Nam",
      rating: 8.5,
      reviews: 150,
      price: 1200000,
      originalPrice: 1440000,
      img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
    },
    {
      id: 8,
      title: "B&b",
      location: "Nha Trang, Việt Nam",
      rating: 7.8,
      reviews: 200,
      price: 900000,
      originalPrice: 1080000,
      img: "https://storage.googleapis.com/a1aa/image/ddb3b6b0-cce3-415b-e810-f2464d368458.jpg",
    },
  ];

  // Thêm dữ liệu mới cho mỗi trang (giả lập)
  const start = (page - 1) * 4;
  const end = start + 4;
  const newData = baseData.slice(start, end).map((item, index) => ({
    ...item,
    id: item.id + (page - 1) * 4 + index,
  }));

  return newData;
};

const ITEMS_PER_PAGE = 4; // 4 items mỗi lần tải

type Accommodation = {
  id: number;
  title: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice: number;
  img: string;
};

const SearchResults = () => {
  const searchParams = useSearchParams();
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef(null);

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
    //   const filters = {
    //     destination: searchParams.get("destination") || "",
    //     checkInDate: searchParams.get("checkInDate") || "",
    //     checkOutDate: searchParams.get("checkOutDate") || "",
    //     guests: searchParams.get("guests") || "",
    //   };
      const newData = await fetchAccommodations(1);
      setAccommodations(newData);
      setIsLoading(false);
    };
    loadInitialData();
  }, [searchParams]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          setPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 1.0 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [hasMore, isLoading]);

  useEffect(() => {
    if (page > 1 && !isLoading) {
      const loadMoreData = async () => {
        setIsLoading(true);
        // const filters = {
        //   destination: searchParams.get("destination") || "",
        //   checkInDate: searchParams.get("checkInDate") || "",
        //   checkOutDate: searchParams.get("checkOutDate") || "",
        //   guests: searchParams.get("guests") || "",
        // };
        const newData = await fetchAccommodations(page);
        if (newData.length < ITEMS_PER_PAGE) {
          setHasMore(false);
        }
        setAccommodations((prev) => [...prev, ...newData]);
        setIsLoading(false);
      };
      loadMoreData();
    }
  }, [page, searchParams]);

  return (
    <section className="max-w-[1200px] mx-auto px-4 mt-14">
      <h2 className="font-semibold text-xl mb-6">Lưu trú tại các chỗ nghỉ đã chọn</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {accommodations.map((item) => (
          <div
            key={item.id}
            className="cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-md transition border border-gray-200"
          >
            <Link href={`/accommodation/${item.id}`}>
              <Image
                width={400}
                height={200}
                alt={`${item.title} accommodation`}
                className="w-full h-48 object-cover rounded-t-lg"
                src={item.img}
              />
              {/* <button className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md">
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
              </button> */}
            </Link>
            <div className="p-3">
              <Link href={`/accommodation/${item.id}`}>
                <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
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
                    {item.originalPrice.toLocaleString("vi-VN")} VND
                  </span>
                </p>
              </Link>
            </div>
          </div>
        ))}
      </div>
      {isLoading && (
        <div className="text-center py-4">Đang tải thêm dữ liệu...</div>
      )}
      {/* {!hasMore && (
        <div className="text-center py-4 text-gray-500">
          Đã tải xong.
        </div>
      )} */}
      <div ref={observerRef} className="h-10"></div> {/* Trigger cho lazy load */}
    </section>
  );
};

export default SearchResults;