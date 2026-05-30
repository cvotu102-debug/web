import { ArrowRight, Activity, Bell, GraduationCap, Users, Image as ImageIcon, QrCode, BookOpen, Star, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const stats = [
    { label: "Đoàn viên", value: "500+", icon: <Users size={20} /> },
    { label: "Hoạt động", value: "24/năm", icon: <Activity size={20} /> },
    { label: "Thành tích", value: "Lá cờ đầu", icon: <Star size={20} /> },
    { label: "Tin tức", value: "1.2k", icon: <BookOpen size={20} /> },
  ];

  const quickLinks = [
    { title: "Hoạt động Đoàn", icon: <Activity className="text-blue-500" size={32} />, color: "bg-blue-500/10" },
    { title: "Tin tức", icon: <Bell className="text-orange-500" size={32} />, color: "bg-orange-500/10" },
    { title: "Tuyển sinh", icon: <GraduationCap className="text-green-500" size={32} />, color: "bg-green-500/10", link: "/tuyen-sinh" },
    { title: "Đoàn viên", icon: <Users className="text-purple-500" size={32} />, color: "bg-purple-500/10" },
    { title: "Thư viện ảnh", icon: <ImageIcon className="text-pink-500" size={32} />, color: "bg-pink-500/10" },
    { title: "QR Điểm danh", icon: <QrCode className="text-teal-500" size={32} />, color: "bg-teal-500/10" },
  ];

  const newsItems = [
    {
      id: 1,
      title: "Lễ kết nạp Đoàn viên mới đợt 26/03",
      date: "26/03/2026",
      image: "https://images.unsplash.com/photo-1523580494112-071d31174ee8?q=80&w=1000&auto=format&fit=crop",
      category: "Hoạt động"
    },
    {
      id: 2,
      title: "Hội thao thanh niên khỏe toàn Trung tâm 2026",
      date: "15/03/2026",
      image: "https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=1000&auto=format&fit=crop",
      category: "Thể thao"
    },
    {
      id: 3,
      title: "Tư vấn tuyển sinh hướng nghiệp lớp 10 năm học 2026-2027",
      date: "10/03/2026",
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1000&auto=format&fit=crop",
      category: "Tuyển sinh"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden pb-16 pt-24">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/90 backdrop-blur-sm"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100/50 to-transparent dark:from-doan-blue/20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl pb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-sm font-medium text-doan-blue dark:text-primary-300 mb-6 animate-fade-in-up border-doan-blue/20" style={{ animationDelay: "100ms" }}>
              <Sparkles size={16} />
              <span>Cổng thông tin Điện tử Thế hệ mới 2026</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-6 animate-fade-in-up leading-tight" style={{ animationDelay: "200ms" }}>
              ĐOÀN TRUNG TÂM <br/>
              <span className="text-gradient">GDNN-GDTX HOÀI NHƠN</span>
            </h1>
            
            <p className="text-lg md:text-xl text-foreground/80 mb-10 animate-fade-in-up max-w-2xl leading-relaxed" style={{ animationDelay: "300ms" }}>
              Môi trường học tập và rèn luyện năng động, sáng tạo dành cho đoàn viên thanh niên. Kết nối, sẻ chia và phát triển kỹ năng toàn diện.
            </p>
            
            <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
              <Link to="/tuyen-sinh">
                <button className="bg-doan-blue hover:bg-primary-700 text-white px-8 py-4 rounded-full font-medium transition-all hover:shadow-xl hover:shadow-doan-blue/30 active:scale-95 flex items-center gap-2 text-lg border border-transparent">
                  Đăng ký tuyển sinh
                  <ArrowRight size={20} />
                </button>
              </Link>
              <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="glass-panel text-doan-blue border-doan-blue/30 bg-white/50 px-8 py-4 rounded-full font-medium transition-all hover:bg-white/80 dark:hover:bg-white/10 active:scale-95 text-lg">
                Khám phá ngay
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full animate-fade-in-up" style={{ animationDelay: "500ms" }}>
        <div className="glass-panel rounded-2xl p-6 shadow-xl flex justify-between items-center overflow-x-auto gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-4 min-w-[150px]">
              <div className="w-12 h-12 rounded-full bg-doan-blue/10 text-doan-blue flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold font-display">{stat.value}</p>
                <p className="text-sm text-foreground/70">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold mb-4">Khối chức năng nhanh</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">Truy cập nhanh các chức năng chính của hệ thống cổng thông tin Đoàn.</p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {quickLinks.map((link, i) => (
            <Link key={i} to={link.link || "#"} className="group relative glass-panel rounded-3xl p-8 hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 cursor-pointer block border border-border/50 hover:border-doan-blue/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10 flex flex-col gap-4">
                <div className={`w-16 h-16 rounded-2xl ${link.color} flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                  {link.icon}
                </div>
                <h3 className="font-semibold text-xl">{link.title}</h3>
                <div className="flex items-center text-doan-blue font-medium text-sm gap-1 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                  Xem thêm <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Highlights / News */}
      <section id="news" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-4">Tin tức nổi bật</h2>
              <p className="text-foreground/70">Cập nhật những hoạt động mới nhất từ Đoàn Trung tâm.</p>
            </div>
            <button onClick={() => document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' })} className="hidden sm:flex text-doan-blue font-medium items-center gap-2 hover:bg-doan-blue/10 px-4 py-2 rounded-full transition-colors">
              Xem tất cả <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.map((news) => (
              <div key={news.id} className="group bg-card rounded-3xl overflow-hidden border border-border/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:border-doan-blue/30 cursor-pointer">
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-doan-blue/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-doan-blue py-1.5 px-4 shadow-sm">
                    {news.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-foreground/50 mb-3 font-medium bg-muted w-fit px-3 py-1 rounded-full">{news.date}</p>
                  <h3 className="font-bold text-lg leading-snug mb-4 group-hover:text-doan-blue transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <div className="mt-auto flex items-center text-sm font-medium text-foreground/70 group-hover:text-doan-blue transition-colors">
                    Đọc tiếp <ArrowRight size={16} className="ml-1 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Highlight */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h2 className="text-3xl font-display font-bold mb-4">Thư viện Truyền thông</h2>
        <p className="text-foreground/70 mb-12 max-w-2xl mx-auto">Những khoảng khắc đẹp và sự kiện đáng nhớ của tuổi trẻ Hoài Nhơn.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          <div className="col-span-2 row-span-2 rounded-3xl overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Gallery" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
              <h3 className="text-white font-semibold text-xl">Lễ Tri ân & Trưởng thành</h3>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=500&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
          </div>
          <div className="rounded-3xl overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1531545514251-b159e38de6fc?q=80&w=500&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
          </div>
          <div className="col-span-2 rounded-3xl overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-white/20 backdrop-blur border border-white/40 p-4 rounded-full text-white">
                <ImageIcon size={24} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
