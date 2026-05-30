import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Sun, Moon, Menu, X, BookOpen, GraduationCap, Users, Image as ImageIcon, LayoutDashboard, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "./lib/utils";

import Home from "./pages/Home";
import Admissions from "./pages/Admissions";
import Dashboard from "./pages/Dashboard";
import Chatbot from "./components/Chatbot";

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

import { createContext, useContext } from "react";
const ThemeContext = createContext<{ theme: "light" | "dark"; toggleTheme: () => void }>({
  theme: "light",
  toggleTheme: () => {},
});
export const useTheme = () => useContext(ThemeContext);

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Trang chủ", href: "/" },
    { name: "Tuyển sinh", href: "/tuyen-sinh" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass-panel border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-doan-blue flex items-center justify-center text-white shadow-lg shadow-doan-blue/20 group-hover:scale-105 transition-transform">
                <Users size={24} />
              </div>
              <div>
                <h1 className="font-display font-bold text-lg leading-tight">ĐOÀN TT GDNN-GDTX</h1>
                <p className="text-xs text-muted-foreground opacity-80 uppercase tracking-widest font-mono">Hoài Nhơn</p>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    location.pathname === link.href ? "text-doan-blue" : "text-foreground/70"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              <Link to="/tuyen-sinh">
                <button className="bg-doan-blue hover:bg-primary-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:shadow-lg hover:shadow-doan-blue/30 active:scale-95 flex items-center gap-2">
                  Đăng ký
                  <ChevronRight size={16} />
                </button>
              </Link>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-20 left-0 w-full glass-panel border-b border-border/50 py-4 px-4 flex flex-col gap-4"
          >
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display font-bold text-lg mb-4">ĐOÀN TT GDNN-GDTX HOÀI NHƠN</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Phát huy sức trẻ, tinh thần xung kích, sáng tạo, xây dựng Đoàn vững mạnh và phát triển Trung tâm.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-doan-blue">Liên kết</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><Link to="/">Trang chủ</Link></li>
              <li><Link to="/tuyen-sinh">Tuyển sinh</Link></li>
              <li><Link to="/dashboard">Hệ thống Quản trị</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-doan-blue">Liên hệ</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>Email: doantntt.hoainhon@example.com</li>
              <li>Điện thoại: 0256.3xxx.xxx</li>
              <li>Địa chỉ: Hoài Nhơn, Bình Định</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/50 text-center text-sm text-foreground/50">
          © {new Date().getFullYear()} Đoàn TT GDNN-GDTX Hoài Nhơn. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col relative overflow-hidden bg-gradient-to-b from-background to-primary-50/20 dark:to-primary-950/20">
          <Navbar />
          <main className="flex-1 pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tuyen-sinh" element={<Admissions />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          <Footer />
          <Chatbot />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
