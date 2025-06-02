import Image from 'next/image';

// Định nghĩa kiểu dữ liệu cho images
interface ImageData {
  src: string;
  alt: string;
}

interface ApartmentGalleryProps {
  images: ImageData[];
}

const ApartmentGallery: React.FC<ApartmentGalleryProps> = ({ images }) => (
  <section className="mt-4 max-w-4xl">
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {images.map((image, idx) => (
        <div key={idx} className="rounded-lg overflow-hidden w-full h-48 sm:h-60">
          <Image
            alt={image.alt}
            className="object-cover w-full h-full"
            src={image.src}
            width={200} // Giá trị ví dụ, thay bằng kích thước thực tế
            height={240} // Giá trị ví dụ, thay bằng kích thước thực tế
            priority={idx === 0} // Ưu tiên tải ảnh đầu tiên
          />
        </div>
      ))}
    </div>
  </section>
);

export default ApartmentGallery;