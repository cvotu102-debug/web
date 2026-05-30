import { useState } from "react";
import { LayoutDashboard, Users, FileText, Settings, Activity, Calendar, QrCode, LogOut, Search, Bell, Menu } from "lucide-react";
import type { Role } from "../types";
import { cn } from "../lib/utils";

export default function Dashboard() {
  const [role, setRole] = useState<Role>("admin");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // MOCK DATA for Admin/Cán bộ
  const recentActivities = [
    { name: "Chiến dịch Mùa hè xanh 2026", date: "15/06/2026", status: "Kế hoạch", participants: 120 },
    { name: "Ngày chủ nhật xanh đợt 3", date: "02/04/2026", status: "Đã xong", participants: 85 },
    { name: "Hỗ trợ Tuyển sinh 2026", date: "10/05/2026", status: "Đang diễn ra", participants: 40 },
  ];

  const members = [
    { id: "HSV001", name: "Nguyễn Văn An", class: "10A1", points: 85, status: "Hoạt động tốt" },
    { id: "HSV002", name: "Trần Thị Bích", class: "10A2", points: 92, status: "Xuất sắc" },
    { id: "HSV003", name: "Lê Hoàng Cường", class: "11B1", points: 65, status: "Khá" },
  ];

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col pt-4">
      {/* Role Switcher Toolbar (For Demo Purposes) */}
      <div className="max-w-7xl mx-auto px-4 w-full mb-4">
         <div className="bg-doan-blue/10 border border-doan-blue/20 rounded-xl p-3 flex flex-wrap items-center gap-4 text-sm max-w-fit">
           <span className="font-semibold text-doan-blue mr-2">Mô phỏng Quyền:</span>
           {(["admin", "officer", "member"] as Role[]).map((r) => (
             <button 
               key={r}
               onClick={() => setRole(r)}
               className={cn(
                 "px-4 py-1.5 rounded-lg font-medium transition-colors cursor-pointer",
                 role === r ? "bg-doan-blue text-white shadow-md shadow-doan-blue/20" : "bg-card text-foreground/70 hover:bg-card/80 border border-border"
               )}
             >
               {r === "admin" ? "Admin" : r === "officer" ? "Cán bộ Đoàn" : "Đoàn viên"}
             </button>
           ))}
         </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-4 w-full pb-12 flex flex-col md:flex-row gap-6">
        
        {/* Sidebar */}
        <div className={cn(
          "bg-card border border-border shrink-0 transition-all overflow-hidden rounded-3xl",
          isSidebarOpen ? "w-full md:w-64" : "w-0 md:w-[80px]"
        )}>
          <div className="p-4 flex items-center justify-between border-b border-border">
            {isSidebarOpen && <span className="font-bold font-display ml-2">App Menu</span>}
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-muted rounded-xl">
              <Menu size={20} />
            </button>
          </div>
          
          <nav className="p-4 space-y-2">
            <NavItem icon={<LayoutDashboard size={20} />} label="Tổng quan" active isOpen={isSidebarOpen} />
            {(role === "admin" || role === "officer") && (
              <>
                <NavItem icon={<Users size={20} />} label="Quản lý Đoàn viên" isOpen={isSidebarOpen} />
                <NavItem icon={<Activity size={20} />} label="Quản lý Hoạt động" isOpen={isSidebarOpen} />
              </>
            )}
            {role === "admin" && (
              <NavItem icon={<FileText size={20} />} label="Quản lý Bài viết" isOpen={isSidebarOpen} />
            )}
            {role === "member" && (
              <>
                <NavItem icon={<Calendar size={20} />} label="Hoạt động của tôi" isOpen={isSidebarOpen} />
                <NavItem icon={<QrCode size={20} />} label="Điểm danh QR" isOpen={isSidebarOpen} />
              </>
            )}
          </nav>

          {isSidebarOpen && role === "admin" && (
            <div className="mt-8 p-4">
              <NavItem icon={<Settings size={20} />} label="Cài đặt hệ thống" isOpen={isSidebarOpen} />
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
          {/* Header */}
          <div className="glass-panel p-4 md:p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold font-display">
                {role === "admin" ? "Bảng điều khiển Quản trị" : role === "officer" ? "Quản lý phong trào" : "Không gian Đoàn viên"}
              </h2>
              <p className="text-sm text-foreground/60 mt-1">Xin chào, Nguyễn Văn Demo ({role})</p>
            </div>

            <div className="flex items-center gap-4 self-end md:self-auto">
              <div className="relative hidden md:block">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
                <input type="text" placeholder="Tìm kiếm..." className="pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-full text-sm outline-none focus:ring-2 ring-doan-blue/50" />
              </div>
              <button className="relative p-2 bg-card rounded-full border border-border hover:bg-muted transition-colors">
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-background"></span>
              </button>
            </div>
          </div>

          {/* Stats Cards (Admin / Officer) */}
          {(role === "admin" || role === "officer") && (
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { l: "Tổng Đoàn viên", v: "524", i: <Users className="text-blue-500" /> },
                 { l: "Hoạt động Tháng", v: "12", i: <Activity className="text-green-500" /> },
                 { l: "Bài viết mới", v: "8", i: <FileText className="text-orange-500" /> },
                 { l: "Đã điểm danh", v: "84%", i: <QrCode className="text-purple-500" /> }
               ].map((s, i) => (
                 <div key={i} className="bg-card p-5 rounded-3xl border border-border shadow-sm flex flex-col gap-3">
                   <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                     {s.i}
                   </div>
                   <div>
                     <div className="text-2xl font-bold font-display">{s.v}</div>
                     <div className="text-xs text-foreground/60">{s.l}</div>
                   </div>
                 </div>
               ))}
             </div>
          )}

          {/* Member Specific View */}
          {role === "member" && (
             <div className="grid md:grid-cols-3 gap-6">
               <div className="md:col-span-2 space-y-6">
                 <div className="bg-gradient-to-br from-doan-blue to-primary-700 rounded-3xl p-6 text-white shadow-xl shadow-doan-blue/20">
                   <div className="flex justify-between items-start mb-8">
                     <div>
                       <div className="text-white/70 text-sm font-medium mb-1">Thẻ Đoàn viên Điện tử</div>
                       <div className="text-2xl font-bold font-display">Nguyễn Văn Demo</div>
                       <div className="text-sm mt-1 font-mono">ID: DVT_2026_001</div>
                     </div>
                     <div className="w-14 h-14 bg-white rounded-xl shadow-inner flex items-center justify-center text-doan-blue">
                       <QrCode size={32} />
                     </div>
                   </div>
                   <div className="flex bg-black/20 p-3 rounded-xl justify-between text-sm backdrop-blur-md">
                     <div>
                       <span className="opacity-70">Chi đoàn:</span> <span className="font-semibold">12A1</span>
                     </div>
                     <div>
                       <span className="opacity-70">Điểm rèn luyện:</span> <span className="font-semibold">92/100</span>
                     </div>
                   </div>
                 </div>

                 {/* Member next activities */}
                 <div className="bg-card rounded-3xl border border-border p-6 shadow-sm">
                   <h3 className="font-bold text-lg mb-4 flex items-center gap-2 font-display">
                     <Calendar className="text-doan-blue" size={20} /> Sự kiện sắp tới
                   </h3>
                   <div className="space-y-4">
                      {recentActivities.slice(0,2).map((ac,i) => (
                        <div key={i} className="flex justify-between items-center bg-muted/30 p-4 rounded-xl border border-border/50">
                          <div>
                            <div className="font-medium text-sm">{ac.name}</div>
                            <div className="text-xs text-foreground/50 mt-1">{ac.date}</div>
                          </div>
                          <button className="text-xs bg-doan-blue text-white px-3 py-1.5 rounded-lg active:scale-95">Tham gia</button>
                        </div>
                      ))}
                   </div>
                 </div>
               </div>

               {/* QR Scan Action */}
               <div className="bg-card rounded-3xl border border-border p-6 flex flex-col items-center justify-center text-center shadow-sm">
                 <div className="w-24 h-24 bg-doan-blue/10 rounded-3xl flex items-center justify-center mb-6 text-doan-blue">
                   <QrCode size={48} />
                 </div>
                 <h4 className="font-bold text-lg mb-2">Quét mã Điểm danh</h4>
                 <p className="text-sm text-foreground/60 mb-6">Mở camera để quét mã QR tại hội trường sự kiện.</p>
                 <button className="bg-foreground text-background px-6 py-3 rounded-xl w-full font-medium shadow-md">Mở Máy ảnh</button>
               </div>
             </div>
          )}

          {/* Table Area (Admin / Officer) */}
          {(role === "admin" || role === "officer") && (
            <div className="bg-card rounded-3xl border border-border p-6 shadow-sm overflow-hidden">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-lg font-display">Danh sách Đoàn viên Nổi bật</h3>
                 <button className="text-sm text-doan-blue font-medium hover:underline">Xem toàn bộ</button>
               </div>
               
               <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left">
                   <thead className="text-xs text-foreground/60 uppercase bg-muted/50">
                     <tr>
                       <th className="px-4 py-3 rounded-l-lg text-nowrap">ID</th>
                       <th className="px-4 py-3 text-nowrap">Họ Tên</th>
                       <th className="px-4 py-3 text-nowrap">Chi Đoàn</th>
                       <th className="px-4 py-3 text-nowrap">Điểm</th>
                       <th className="px-4 py-3 rounded-r-lg text-nowrap">Trạng thái</th>
                     </tr>
                   </thead>
                   <tbody>
                     {members.map((m, i) => (
                       <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-muted/20 transition-colors">
                         <td className="px-4 py-4 font-mono font-medium">{m.id}</td>
                         <td className="px-4 py-4 font-medium">{m.name}</td>
                         <td className="px-4 py-4">{m.class}</td>
                         <td className="px-4 py-4">
                           <div className="flex items-center gap-2">
                             <div className="h-1.5 w-16 bg-muted rounded-full overflow-hidden">
                               <div className="h-full bg-doan-blue rounded-full" style={{width: `${m.points}%`}}></div>
                             </div>
                             <span className="text-xs">{m.points}</span>
                           </div>
                         </td>
                         <td className="px-4 py-4">
                           <span className="px-2 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs font-medium border border-green-500/20">
                             {m.status}
                           </span>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, isOpen, active = false }: { icon: React.ReactNode, label: string, isOpen: boolean, active?: boolean }) {
  return (
    <button className={cn(
      "w-full flex items-center justify-start gap-3 p-3 rounded-xl transition-all cursor-pointer group",
      active ? "bg-doan-blue/10 text-doan-blue font-medium" : "text-foreground/70 hover:bg-muted"
    )}>
      <div className={cn("transition-colors", active ? "text-doan-blue" : "text-foreground/60 group-hover:text-foreground")}>{icon}</div>
      {isOpen && <span className="text-sm truncate">{label}</span>}
    </button>
  );
}
