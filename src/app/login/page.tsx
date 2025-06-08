"use client"; // Đánh dấu component là Client Component vì sử dụng useEffect và useState

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import LogoWeb from "../assets/logo-booking.png";
import LogoMobile from "../assets/logo-mobile.png";
import { auth, googleProvider, facebookProvider } from "../utils/firebase";
import { onAuthStateChanged, signInWithPopup } from "firebase/auth";
import { useAuth } from "@/app/context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [showLogin, setShowLogin] = useState<boolean>(true); // State để điều khiển form hiển thị
  const [activeButton, setActiveButton] = useState<string>("login"); // State để theo dõi nút active
  const [isLoading, setIsLoading] = useState<boolean>(false); // State cho loading
  const router = useRouter();
  const { updateUser } = useAuth();

  // Theo dõi trạng thái đăng nhập Firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push("/");
      }
    });
    return () => unsubscribe();
  }, [router]);

  // Xử lý đăng nhập bằng Google
  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      setError("");
      await signInWithPopup(auth, googleProvider);
    } catch (err: Error | unknown) {
      console.error(err);
      if (err instanceof Error) {
        setError(getFriendlyErrorMessage(err.message));
      } else {
        setError("Đã có lỗi xảy ra. Vui lòng thử lại sau.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Xử lý đăng nhập bằng Facebook
  const handleFacebookSignIn = async () => {
    try {
      setIsLoading(true);
      setError("");
      await signInWithPopup(auth, facebookProvider);
    } catch (err: Error | unknown) {
      console.error(err);
      if (err instanceof Error) {
        setError(getFriendlyErrorMessage(err.message));
      } else {
        setError("Đã có lỗi xảy ra. Vui lòng thử lại sau.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Xử lý đăng nhập bằng form (gọi API Strapi)
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/auth/local`,
        {
          method: "POST",
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            identifier: username, // Sử dụng username làm identifier
            password: password,
          }),
        }
      );
      const data = await response.json();
      if (data.error) {
        setError(
          data.error.message || "Đăng nhập thất bại. Vui lòng kiểm tra lại."
        );
      } else {
        // Lưu token và thông tin người dùng (tạm thời lưu vào localStorage)
        localStorage.setItem("token", data.jwt);
        localStorage.setItem(
          "user",
          JSON.stringify({
            displayName: data.user.username,
            email: data.user.email,
          })
        );
        updateUser({
          displayName: data.user.username,
          email: data.user.email,
        });
        router.push("/");
      }
    } catch (err) {
      console.error("handleLoginSubmit", err);
      setError("Đã có lỗi xảy ra khi kết nối đến máy chủ.");
    } finally {
      setIsLoading(false);
    }
  };

  // Xử lý đăng ký bằng form (gọi API Strapi)
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/auth/local/register`,
        {
          method: "POST",
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username,
            email: email,
            password: password,
          }),
        }
      );
      const data = await response.json();
      if (data.error) {
        setError(
          data.error.message || "Đăng ký thất bại. Vui lòng kiểm tra lại."
        );
      } else {
        // Lưu token và thông tin người dùng (tạm thời lưu vào localStorage)
        localStorage.setItem("token", data.jwt);
        localStorage.setItem(
          "user",
          JSON.stringify({
            displayName: data.user.username,
            email: data.user.email,
          })
        );
        updateUser({
          displayName: data.user.username,
          email: data.user.email,
        });
        router.push("/");
      }
    } catch (err) {
      console.error("handleRegisterSubmit", err);
      setError("Đã có lỗi xảy ra khi kết nối đến máy chủ.");
    } finally {
      setIsLoading(false);
    }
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
    <div className="bg-white text-black min-h-screen">
      <header className="bg-booking-blue flex items-center justify-between px-4 sm:px-6 md:px-10 h-14">
        <div className="text-white font-semibold text-sm sm:text-base">
          <Link href="/">
            <div className="relative hidden md:block">
              <Image
                alt="logo"
                className="w-full h-14 object-contain"
                src={LogoWeb}
                width={200}
                height={64}
              />
            </div>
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

        {/* Buttons Đăng ký và Đăng nhập */}
        <div className="mb-6 flex justify-between">
          <button
            className={`w-1/2 mr-2 text-xs font-semibold py-2 rounded transition ${
              activeButton === "register"
                ? "border-2 border-booking-blue bg-white text-booking-blue hover:bg-gray-100"
                : "bg-booking-button text-white hover:bg-booking-button-hover"
            }`}
            onClick={() => {
              setShowLogin(false);
              setActiveButton("register");
              setEmail("");
              setUsername("");
              setPassword("");
              setError("");
            }}
          >
            Đăng ký
          </button>
          <button
            className={`w-1/2 ml-2 text-xs font-semibold py-2 rounded transition ${
              activeButton === "login"
                ? "border-2 border-booking-blue bg-white text-booking-blue hover:bg-gray-100"
                : "bg-booking-button text-white hover:bg-booking-button-hover"
            }`}
            onClick={() => {
              setShowLogin(true);
              setActiveButton("login");
              setEmail("");
              setUsername("");
              setPassword("");
              setError("");
            }}
          >
            Đăng nhập
          </button>
        </div>

        {/* Form Đăng nhập */}
        {showLogin && (
          <form onSubmit={handleLoginSubmit}>
            {error && (
              <div className="text-red-600 text-xs mb-4 bg-red-100 p-2 rounded">
                {error}
              </div>
            )}
            <label
              className="block text-xs font-semibold mb-1 text-black"
              htmlFor="login-username"
            >
              Tên người dùng
            </label>
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-booking-button mb-2"
              id="login-username"
              placeholder="Nhập tên người dùng"
              required
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <label
              className="block text-xs font-semibold mb-1 text-black"
              htmlFor="login-password"
            >
              Mật khẩu
            </label>
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-booking-button"
              id="login-password"
              placeholder="Nhập mật khẩu"
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              className="mt-4 w-full bg-booking-button text-white text-xs font-semibold py-2 rounded hover:bg-booking-button-hover"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Đang xử lý..." : "Đăng nhập"}
            </button>
          </form>
        )}

        {/* Form Đăng ký */}
        {!showLogin && (
          <form onSubmit={handleRegisterSubmit}>
            {error && (
              <div className="text-red-600 text-xs mb-4 bg-red-100 p-2 rounded">
                {error}
              </div>
            )}
            <label
              className="block text-xs font-semibold mb-1 text-black"
              htmlFor="reg-username"
            >
              Tên người dùng
            </label>
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-booking-button mb-2"
              id="reg-username"
              placeholder="Nhập tên người dùng"
              required
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <label
              className="block text-xs font-semibold mb-1 text-black"
              htmlFor="reg-email"
            >
              Địa chỉ email
            </label>
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-booking-button mb-2"
              id="reg-email"
              placeholder="Nhập địa chỉ email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label
              className="block text-xs font-semibold mb-1 text-black"
              htmlFor="reg-password"
            >
              Mật khẩu
            </label>
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-booking-button"
              id="reg-password"
              placeholder="Nhập mật khẩu"
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              className="mt-4 w-full bg-booking-button text-white text-xs font-semibold py-2 rounded hover:bg-booking-button-hover"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Đang xử lý..." : "Đăng ký"}
            </button>
          </form>
        )}

        {/* Overlay loading */}
        {isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-booking-blue"></div>
          </div>
        )}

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
            disabled={isLoading}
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
            disabled={isLoading}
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
