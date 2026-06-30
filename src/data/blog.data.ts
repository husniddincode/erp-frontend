import type { BlogPost } from "../types/blog.type";

export const blogCategories: string[] = [
  "Barchasi",
  "Karyera",
  "Texnologiya",
  "O'qish bo'yicha maslahat",
  "Yangiliklar",
];

export const blogPosts: BlogPost[] = [
  {
    id: "frontend-2026",
    cover:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60",
    category: "Texnologiya",
    title: "2026-yilda frontend dasturchi bo'lish uchun nimalarni bilish kerak?",
    excerpt:
      "React, TypeScript va zamonaviy build vositalari haqida boshlang'ich dasturchilar uchun qisqacha yo'l xaritasi.",
    author: "Akmal Karimov",
    authorPhoto: "https://i.pravatar.cc/100?img=12",
    date: "12-yanvar, 2026",
    readTime: "6 daqiqa",
  },
  {
    id: "cv-tayyorlash",
    cover:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=60",
    category: "Karyera",
    title: "IT sohasida ishga kirish uchun CV qanday tayyorlanadi?",
    excerpt:
      "Rekruterlar e'tiborini tortadigan rezyume yozish bo'yicha amaliy maslahatlar va misollar.",
    author: "Nodira Yusupova",
    authorPhoto: "https://i.pravatar.cc/100?img=47",
    date: "28-dekabr, 2025",
    readTime: "5 daqiqa",
  },
  {
    id: "uzluksiz-oqish",
    cover:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=60",
    category: "O'qish bo'yicha maslahat",
    title: "Dasturlashni o'rganishda izchillikni qanday saqlash mumkin?",
    excerpt:
      "Ko'plab boshlovchilar yo'l boshida charchab qoladi. Motivatsiyani yo'qotmaslik uchun amaliy usullar.",
    author: "Sherzod Rahimov",
    authorPhoto: "https://i.pravatar.cc/100?img=33",
    date: "14-dekabr, 2025",
    readTime: "4 daqiqa",
  },
  {
    id: "yangi-kurs-elon",
    cover:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=60",
    category: "Yangiliklar",
    title: "Markazimizda yangi DevOps yo'nalishi ochildi",
    excerpt:
      "Endi Docker, Kubernetes va CI/CD bo'yicha to'liq amaliy kurs orqali zamonaviy infratuzilma mutaxassisi bo'lishingiz mumkin.",
    author: "Jasur Mahmudov",
    authorPhoto: "https://i.pravatar.cc/150?img=53",
    date: "2-dekabr, 2025",
    readTime: "3 daqiqa",
  },
  {
    id: "ux-portfolio",
    cover:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=60",
    category: "Karyera",
    title: "Dizayner sifatida kuchli portfolio qanday yaratiladi?",
    excerpt:
      "Ish beruvchilar e'tibor qaratadigan portfolio elementlari va loyihalarni qanday taqdim etish kerakligi haqida.",
    author: "Madina Ergasheva",
    authorPhoto: "https://i.pravatar.cc/150?img=45",
    date: "20-noyabr, 2025",
    readTime: "7 daqiqa",
  },
  {
    id: "python-vs-js",
    cover:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=60",
    category: "Texnologiya",
    title: "Python yoki JavaScript: qaysi birini birinchi o'rganish kerak?",
    excerpt:
      "Ikkala tilning kuchli va kuchsiz tomonlari, qaysi yo'nalishlar uchun mosligi haqida qiyosiy tahlil.",
    author: "Sevara Tursunova",
    authorPhoto: "https://i.pravatar.cc/150?img=26",
    date: "5-noyabr, 2025",
    readTime: "6 daqiqa",
  },
];
