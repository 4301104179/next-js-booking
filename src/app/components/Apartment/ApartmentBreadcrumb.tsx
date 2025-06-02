import Link from "next/link";

const ApartmentBreadcrumb = ({ title }: { title: string }) => (
  <div className="max-w-7xl mx-auto px-3 py-3 text-xs sm:text-sm text-gray-600">
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center space-x-1 sm:space-x-2"
    >
      <Link className="hover:underline" href="/">
        Trang chủ
      </Link>
      <span>/</span>
      <Link className="hover:underline" href="#">
        Căn hộ
      </Link>
      <span>/</span>
      <Link className="hover:underline" href="#">
        Việt Nam
      </Link>
      <span>/</span>
      <span className="font-semibold text-gray-900 truncate max-w-[12rem] sm:max-w-xs">
        {title}
      </span>
    </nav>
  </div>
);

export default ApartmentBreadcrumb;
