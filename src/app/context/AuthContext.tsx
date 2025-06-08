"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { auth } from "../utils/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

interface LocalUser {
  displayName?: string;
  email?: string;
  photoURL?: string;
  // Thêm các trường khác từ Strapi nếu cần
}

interface AuthContextType {
  user: User | LocalUser | null;
  loading: boolean;
  updateUser: (user: User | LocalUser | null) => void; // Hàm mới để cập nhật user
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  updateUser: () => {}, // Giá trị mặc định
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null | LocalUser>(null);
  const [loading, setLoading] = useState(true);

  // Hàm cập nhật user
  const updateUser = (newUser: User | LocalUser | null) => {
    if (newUser) {
      // localStorage.setItem("user", JSON.stringify(newUser));
      setUser(newUser);
    } else {
      localStorage.removeItem("user");
      setUser(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // Nếu đăng nhập qua Firebase (Google/Facebook)
        setUser(user);
      } else {
        // Kiểm tra đăng nhập qua Strapi (localStorage)
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        } else {
          setUser(null);
        }
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
