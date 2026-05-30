import { BookOpen, GraduationCap, CheckCircle2, ChevronRight, FileText, Send, Calendar } from "lucide-react";

export default function Admissions() {
  const steps = [
    { title: "Tìm hiểu thông tin", description: "Xem xét các ngành nghề phù hợp với bản thân" },
    { title: "Nộp hồ sơ trực tuyến", description: "Điền form thông tin bên dưới" },
    { title: "Nhận tư vấn", description: "Cán bộ Trung tâm sẽ gọi điện hướng dẫn chi tiết" },
    { title: "Hoàn tất thủ tục", description: "Nộp hồ sơ giấy và học phí tại Trung tâm" },
  ];

  const profiles = [
    "Sơ yếu lý lịch có xác nhận của địa phương",
    "Bản sao Giấy khai sinh, CCCD",
    "Học bạ THCS hoặc THPT (bản sao công chứng)",
    "Bằng tốt nghiệp hoặc Giấy chứng nhận (Tạm thời)",
    "4 ảnh 3x4 (mới chụp trong vòng 6 tháng)",
  ];

  const majors = [
    "Kỹ thuật máy tính, Mạng máy tính",
    "Kế toán doanh nghiệp",
    "Điện công nghiệp, Điện tử công nghiệp",
    "Cơ khí, Hàn, Cắt gọt kim loại",
    "May thời trang",
    "Nghiệp vụ nhà hàng khách sạn"
  ];

  return (
    <div className="min-h-screen pb-20">
       {/* Hero Mini Banner */}
       <div className="bg-doan-blue/5 dark:bg-doan-blue/10 py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">Tuyển sinh 2026</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Học văn hóa hệ GDTX cấp THPT kết hợp học nghề nghiệp với chi phí tối ưu, cơ hội việc làm rộng mở sau khi tốt nghiệp.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid lg:grid-cols-12 gap-12">
        {/* Left Col: Info */}
        <div className="lg:col-span-7 space-y-12">
          
          <section className="glass-panel p-8 rounded-3xl">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-doan-blue" size={32} />
              <h2 className="text-2xl font-bold font-display">Hệ GDTX THPT & Nghề</h2>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-6">
              Mô hình đào tạo 9+ mang lại lợi ích kép cho học sinh tốt nghiệp THCS. Các em vừa được học chương trình GDTX cấp THPT (rút gọn), vừa được học các ngành nghề chuyên môn theo nhu cầu xã hội.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-muted p-4 rounded-xl border border-border/50">
                <h4 className="font-semibold text-doan-blue mb-2">Học phí lý tưởng</h4>
                <p className="text-sm text-foreground/70">Được nhà nước trợ cấp học phí học nghề theo quy định, học phí hệ văn hóa rất thấp.</p>
              </div>
              <div className="bg-muted p-4 rounded-xl border border-border/50">
                <h4 className="font-semibold text-doan-blue mb-2">Bằng cấp chuẩn</h4>
                <p className="text-sm text-foreground/70">Nhận cùng lúc Bằng tốt nghiệp THPT và Bằng Trung cấp Tốt nghiệp Nghề hệ chính quy.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-6">Ngành nghề Đào tạo</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {majors.map((major, i) => (
                <div key={i} className="flex items-start gap-3 p-4 glass-panel rounded-xl hover:border-doan-blue/50 transition-colors">
                  <div className="mt-0.5 text-doan-blue"><BookOpen size={18} /></div>
                  <span className="font-medium text-foreground/80">{major}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-6">Hồ sơ Cần chuẩn bị</h2>
            <ul className="space-y-3">
              {profiles.map((item, i) => (
                <li key={i} className="flex items-center gap-3 bg-card p-4 rounded-xl border border-border">
                  <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                  <span className="text-foreground/80 text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </section>

        </div>

        {/* Right Col: Form & Steps */}
        <div className="lg:col-span-5 relative">
          <div className="lg:sticky lg:top-28 space-y-6">
            
            <div className="glass-panel p-8 rounded-3xl shadow-xl shadow-doan-blue/5 border border-doan-blue/10 bg-card/80">
              <div className="mb-6">
                <h3 className="text-2xl font-bold font-display flex items-center gap-2">
                  <FileText className="text-doan-blue" size={24} />
                  Đăng ký trực tuyến
                </h3>
                <p className="text-xs text-foreground/60 mt-2">Dành cho học sinh chưa nộp trực tiếp</p>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium mb-1 line-clamp-1 text-foreground/80">Họ và tên thí sinh</label>
                  <input type="text" className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-doan-blue/50 outline-none transition-all" placeholder="Nguyễn Văn A" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 line-clamp-1 text-foreground/80">Số điện thoại liên hệ</label>
                  <input type="tel" className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-doan-blue/50 outline-none transition-all" placeholder="09xxxxxxx" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 line-clamp-1 text-foreground/80">Năm sinh</label>
                  <input type="number" className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-doan-blue/50 outline-none transition-all" placeholder="2011" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 line-clamp-1 text-foreground/80">Ngành nghề dự định</label>
                  <select className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-doan-blue/50 outline-none transition-all appearance-none cursor-pointer">
                    <option disabled selected>-- Chọn ngành --</option>
                    {majors.map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                
                <button className="w-full mt-4 bg-doan-blue hover:bg-primary-700 text-white py-4 rounded-xl font-medium shadow-lg shadow-doan-blue/30 active:scale-95 transition-all flex items-center justify-center gap-2">
                  <Send size={18} />
                  Gửi Đăng Ký 
                </button>
              </form>
            </div>

            {/* Quick Steps Tracker */}
            <div className="bg-doan-blue/5 p-6 rounded-2xl border border-doan-blue/10">
              <h4 className="font-bold mb-4 font-display flex items-center gap-2 text-doan-blue">
                <Calendar size={18} />
                Quy trình tuyển sinh
              </h4>
              <div className="space-y-4">
                {steps.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-6 h-6 rounded-full bg-doan-blue text-white flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                      {i !== steps.length - 1 && <div className="w-0.5 h-full bg-doan-blue/20 my-1"></div>}
                    </div>
                    <div className="pb-3 text-sm">
                      <p className="font-semibold">{step.title}</p>
                      <p className="text-foreground/60 text-xs mt-0.5">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
