"use client"; // Đánh dấu component là Client Component vì sử dụng useEffect và useState

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Logo from "../assets/logo-booking.png";
import LogoWeb from "../assets/logo-booking.png";
import LogoMobile from "../assets/logo-mobile.png";
// import { auth, googleProvider, facebookProvider } from '@/lib/firebase';
// import { signInWithPopup, onAuthStateChanged } from 'firebase/auth';
import { auth, googleProvider, facebookProvider } from "../utils/firebase";
import { onAuthStateChanged, signInWithPopup } from "firebase/auth";

const Login = () => {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string>("");
  const router = useRouter();

  // Theo dõi trạng thái đăng nhập
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // Người dùng đã đăng nhập, điều hướng về trang chủ
        router.push("/");
      }
    });
    return () => unsubscribe();
  }, [router]);

  // Xử lý đăng nhập bằng Google
  const handleGoogleSignIn = async () => {
    try {
      setError("");
      await signInWithPopup(auth, googleProvider);
      // Firebase sẽ tự động quản lý phiên đăng nhập
    } catch (err: Error | unknown) {
      console.error(err);
      if (err instanceof Error) {
        setError(getFriendlyErrorMessage(err.message));
      } else {
        setError("Đã có lỗi xảy ra. Vui lòng thử lại sau.");
      }
    }
  };

  // Xử lý đăng nhập bằng Facebook
  const handleFacebookSignIn = async () => {
    try {
      setError("");
      await signInWithPopup(auth, facebookProvider);
    } catch (err: Error | unknown) {
      console.error(err);
      if (err instanceof Error) {
        setError(getFriendlyErrorMessage(err.message));
      } else {
        setError("Đã có lỗi xảy ra. Vui lòng thử lại sau.");
      }
    }
  };

  // Xử lý đăng nhập bằng email (chưa triển khai backend)
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(
      "Đăng nhập bằng email chưa được triển khai. Vui lòng sử dụng Google hoặc Facebook."
    );
  };

  // Chuyển mã lỗi Firebase thành thông báo thân thiện
  const getFriendlyErrorMessage = (errorCode: string): string => {
    switch (errorCode) {
      case "auth/popup-closed-by-user":
        return "Cửa sổ đăng nhập bị đóng trước khi hoàn tất.";
      case "auth/account-exists-with-different-credential":
        return "Tài khoản đã tồn tại với phương thức đăng nhập khác. Vui lòng thử phương thức khác.";
      case "auth/network-request-failed":
        return "Lỗi kết nối mạng. Vui lòng kiểm tra kết nối và thử lại.";
      default:
        return "Đã có lỗi xảy ra. Vui lòng thử lại sau.";
    }
  };

  return (
    <div className="bg-white text-black">
      <header className="bg-booking-blue flex items-center justify-between px-4 sm:px-6 md:px-10 h-14">
        <div className="text-white font-semibold text-sm sm:text-base">
          <Link href="/">
            {/* <Image
              alt="Booking.com logo"
              className="w-full h-12 object-cover"
              src={Logo}
              width={120}
              height={48}
              priority
            /> */}
            {/* Logo for desktop */}
            <div className="relative hidden md:block">
              <Image
                alt="logo"
                className="w-full h-14 object-contain"
                src={LogoWeb}
                width={200}
                height={64}
              />
            </div>
            {/* Logo for mobile */}
            <div className="relative block md:hidden">
              <Image
                alt="logo"
                className="w-full h-12 object-contain"
                src={LogoMobile}
                width={200}
                height={64}
              />
            </div>
          </Link>
        </div>
      </header>
      <main className="max-w-md mx-auto mt-10 px-4 sm:px-6">
        <h1 className="font-semibold text-base mb-2 text-black">
          Đăng nhập hoặc tạo tài khoản
        </h1>
        <p className="text-xs mb-4 text-black">
          Bạn có thể đăng nhập tài khoản Booking.com của mình để truy cập các
          dịch vụ của chúng tôi.
        </p>
        {error && (
          <div className="text-red-600 text-xs mb-4 bg-red-100 p-2 rounded">
            {error}
          </div>
        )}
        <form onSubmit={handleEmailSubmit}>
          <label
            className="block text-xs font-semibold mb-1 text-black"
            htmlFor="email"
          >
            Địa chỉ email
          </label>
          <input
            className="w-full border border-gray-300 rounded px-3 py-2 text-xs text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-booking-button"
            id="email"
            placeholder="Nhập địa chỉ email của bạn"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            className="mt-4 w-full bg-booking-button text-white text-xs font-semibold py-2 rounded hover:bg-booking-button-hover"
            type="submit"
          >
            Tiếp tục với email
          </button>
        </form>
        <div className="relative my-6 text-center text-xs text-gray-500">
          <hr className="border-gray-300" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2">
            hoặc sử dụng một trong các lựa chọn này
          </span>
        </div>
        <div className="flex justify-center space-x-6">
          <button
            aria-label="Continue with Google"
            className="border border-gray-300 rounded p-3 flex items-center justify-center w-12 h-12 hover:bg-gray-100 transition"
            onClick={handleGoogleSignIn}
          >
            <Image
              alt="Google logo, multicolor G letter"
              className="w-5 h-5"
              src="https://storage.googleapis.com/a1aa/image/0e2525ce-5b2c-49e2-bc80-3a439e1745a6.jpg"
              width={20}
              height={20}
            />
          </button>
          <button
            aria-label="Continue with Apple"
            className="border border-gray-300 rounded p-3 flex items-center justify-center w-12 h-12 hover:bg-gray-100 transition"
            disabled
          >
            <Image
              alt="Apple logo, black apple icon"
              className="w-5 h-5"
              src="https://storage.googleapis.com/a1aa/image/9669171e-0fba-4785-924a-34b208f24b5d.jpg"
              width={20}
              height={20}
            />
          </button>
          <button
            aria-label="Continue with Facebook"
            className="border border-gray-300 rounded p-3 flex items-center justify-center w-12 h-12 hover:bg-gray-100 transition"
            onClick={handleFacebookSignIn}
          >
            <Image
              alt="Facebook logo, white F letter on blue background"
              className="w-5 h-5"
              src="https://storage.googleapis.com/a1aa/image/0a5d6ec2-4a1c-477d-80ca-7d5d14e19534.jpg"
              width={20}
              height={20}
            />
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-500 mt-8 leading-tight">
          Qua việc đăng nhập hoặc tạo tài khoản, bạn đồng ý với các{" "}
          <Link className="text-booking-button underline" href="/terms">
            Điều khoản và Điều kiện
          </Link>{" "}
          cũng như{" "}
          <Link className="text-booking-button underline" href="/privacy">
            Chính sách An toàn và Bảo mật
          </Link>{" "}
          của chúng tôi
          <br />
          Bảo lưu mọi quyền.
          <br />
          Bản quyền (2006 - 2025) - Booking.com™
        </p>
      </main>
    </div>
  );
};

export default Login;
