export type Role = "admin" | "officer" | "member" | "guest";

export interface User {
  id: string;
  name: string;
  role: Role;
  avatar?: string;
  email: string;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
  category: "Hoạt động Đoàn" | "Thông báo" | "Tuyển sinh";
}

export interface StatItem {
  label: string;
  value: string | number;
  icon: any;
}
