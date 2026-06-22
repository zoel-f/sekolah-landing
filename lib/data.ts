import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Trophy,
  Users,
  Mic2,
  MapPin,
  HeartHandshake,
  Monitor,
  FlaskConical,
  Library,
  Building2,
  CircleDot,
  UtensilsCrossed,
  HeartPulse,
  Sparkles,
  HelpCircle,
} from "lucide-react";

export interface Activity {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export const kegiatan: Activity[] = [
  {
    icon: Sparkles,
    title: "Upacara Bendera",
    description: "Upacara rutin setiap Senin untuk membentuk karakter disiplin dan nasionalisme siswa.",
    color: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    icon: Users,
    title: "MPLS",
    description: "Masa Pengenalan Lingkungan Sekolah yang seru dan edukatif untuk siswa baru.",
    color: "from-teal-500/20 to-teal-600/5",
  },
  {
    icon: Trophy,
    title: "Class Meeting",
    description: "Kompetisi antar kelas yang sportif dan menyenangkan di akhir semester.",
    color: "from-green-500/20 to-green-600/5",
  },
  {
    icon: Mic2,
    title: "Pentas Seni",
    description: "Panggung ekspresi siswa dalam bidang seni musik, tari, teater, dan lainnya.",
    color: "from-emerald-400/20 to-emerald-500/5",
  },
  {
    icon: MapPin,
    title: "Field Trip",
    description: "Kunjungan edukatif ke museum, pabrik, dan tempat bersejarah.",
    color: "from-cyan-500/20 to-cyan-600/5",
  },
  {
    icon: HeartHandshake,
    title: "Bakti Sosial",
    description: "Kegiatan sosial untuk membantu masyarakat sekitar dan melatih empati.",
    color: "from-emerald-600/20 to-emerald-700/5",
  },
];

export interface Facility {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const fasilitas: Facility[] = [
  { icon: Monitor, title: "Lab Komputer", description: "60 unit PC terbaru dengan internet fiber 1 Gbps" },
  { icon: FlaskConical, title: "Lab IPA", description: "Laboratorium IPA modern untuk praktikum sains" },
  { icon: Library, title: "Perpustakaan", description: "10.000+ koleksi buku & akses e-library digital" },
  { icon: Building2, title: "Aula Serbaguna", description: "Kapasitas 500 orang untuk event & seminar" },
  { icon: CircleDot, title: "Lapangan Basket", description: "Lapangan standar nasional untuk olahraga" },
  { icon: UtensilsCrossed, title: "Kantin Sehat", description: "Menu bergizi dengan harga terjangkau" },
  { icon: HeartPulse, title: "UKS", description: "Unit Kesehatan Sekolah dengan perawat jaga" },
  { icon: BookOpen, title: "Masjid", description: "Tempat ibadah nyaman untuk kegiatan rohani Islam" },
];

export interface KurikulumCard {
  icon: LucideIcon;
  title: string;
  description: string;
  details: string[];
}

export const kurikulum: KurikulumCard[] = [
  {
    icon: BookOpen,
    title: "Kurikulum Nasional",
    description: "Kurikulum Merdeka yang adaptif dan berbasis proyek untuk pengembangan karakter.",
    details: [
      "Bahasa Indonesia, Matematika, IPA, IPS",
      "Bahasa Inggris (Cambridge curriculum)",
      "Pendidikan Pancasila & Kewarganegaraan",
    ],
  },
  {
    icon: Sparkles,
    title: "Muatan Lokal",
    description: "Pelajaran khas daerah yang memperkaya khasanah budaya dan karakter lokal.",
    details: [
      "Bahasa Daerah (Jawa/Sunda)",
      "Seni & Budaya Lokal",
      "Pendidikan Lingkungan Hidup",
    ],
  },
  {
    icon: Trophy,
    title: "Ekstrakurikuler",
    description: "25+ kegiatan pengembangan diri untuk menggali potensi siswa.",
    details: [
      "Basket, Futsal, Badminton",
      "Robotik & Coding",
      "English Club, Japanese Club",
      "PMR, Pramuka, Paskibraka",
      "Paduan Suara & Musik",
      "Jurnalistik & Fotografi",
    ],
  },
];

export interface Guru {
  nama: string;
  jabatan: string;
  bio: string;
  avatar: string;
}

export const guru: Guru[] = [
  {
    nama: "Dra. Siti Aminah, M.Pd",
    jabatan: "Kepala Sekolah",
    bio: "20+ tahun pengalaman di bidang manajemen pendidikan.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SitiAminah",
  },
  {
    nama: "Budi Santoso, S.Pd",
    jabatan: "Guru Matematika",
    bio: "Lulusan ITB, ahli dalam olimpiade matematika.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=BudiSantoso",
  },
  {
    nama: "Rina Kusuma, M.Si",
    jabatan: "Guru IPA",
    bio: "Metode pembelajaran eksperimen yang menyenangkan.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RinaKusuma",
  },
  {
    nama: "Andi Pratama, S.Pd",
    jabatan: "Guru Bahasa Inggris",
    bio: "Cambridge certified, fasilitator English club.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AndiPratama",
  },
  {
    nama: "Dewi Lestari, S.Sn",
    jabatan: "Guru Seni Budaya",
    bio: "Seniman profesional, pembimbing ekskul teater.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DewiLestari",
  },
  {
    nama: "Hendra Wijaya, M.Kom",
    jabatan: "Guru TIK",
    bio: "AI & ML enthusiast, mentor robotik sekolah.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=HendraWijaya",
  },
];

export interface Testimoni {
  nama: string;
  tahun: number;
  quotes: string;
  avatar: string;
}

export const testimoni: Testimoni[] = [
  {
    nama: "Rafi Ahmad",
    tahun: 2023,
    quotes:
      "Sekolah ini membentuk saya jadi pribadi yang disiplin dan percaya diri. Fasilitas lengkap, guru-guru supportive banget.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RafiAhmad",
  },
  {
    nama: "Salsabila Putri",
    tahun: 2022,
    quotes:
      "Berkat bimbingan guru di sini, saya diterima di PTN favorit. Ekstrakurikulernya juga lengkap dan seru!",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SalsabilaPutri",
  },
  {
    nama: "Dimas Pratama",
    tahun: 2024,
    quotes:
      "Lingkungannya positif, teman-teman solid. Yang paling berkesan: program robotik dan field trip-nya amazing!",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DimasPratama",
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "Kapan pendaftaran siswa baru dibuka?",
    answer:
      "Pendaftaran siswa baru dibuka setiap awal tahun ajaran (Juli) dan juga menerima pendaftaran di tengah tahun untuk kelas tertentu tergantung ketersediaan kuota.",
  },
  {
    question: "Apa saja syarat pendaftaran?",
    answer:
      "Syarat pendaftaran: fotokopi rapor kelas 6, fotokopi akta kelahiran, fotokopi kartu keluarga, pas foto 3x4 (4 lembar), dan formulir pendaftaran yang sudah diisi lengkap.",
  },
  {
    question: "Berapa biaya pendaftaran dan SPP?",
    answer:
      "Biaya pendaftaran gratis. SPP bulanan terjangkau dan tersedia program beasiswa untuk siswa berprestasi. Detail biaya bisa dikonfirmasi saat visit sekolah.",
  },
  {
    question: "Apakah ada program unggulan?",
    answer:
      "Ya, kami memiliki program unggulan: Kelas Cambridge (bilingual), Kelas Robotik, Kelas Olahraga, dan Kelas Seni. Penjurusan mulai dari kelas X.",
  },
  {
    question: "Bagaimana sistem penjurusan di kelas X?",
    answer:
      "Tersedia 4 jurusan: IPA, IPS, Bahasa, dan Kejuruan (TKJ & Multimedia). Penjurusan berdasarkan minat, bakat, dan rekomendasi guru BK.",
  },
  {
    question: "Apakah ada program boarding school?",
    answer:
      "Ya, kami menyediakan asrama dengan kapasitas 200 siswa. Fasilitas asrama lengkap: kamar ber-AC, ruang belajar, kantin, dan pengawasan 24 jam.",
  },
  {
    question: "Bagaimana cara menghubungi sekolah?",
    answer:
      "Anda bisa menghubungi kami via WhatsApp di nomor yang tertera, email, atau langsung datang ke sekolah pada jam kerja (Senin-Jumat, 08.00-16.00).",
  },
  {
    question: "Apakah ada kegiatan outing / field trip?",
    answer:
      "Tentu! Setiap tahun ada 2-3 kali field trip ke berbagai destinasi edukatif: museum, pabrik, tempat bersejarah, dan kegiatan alam.",
  },
];

export const stats = [
  { value: "1500+", label: "Siswa Aktif" },
  { value: "75+", label: "Guru & Staff" },
  { value: "25+", label: "Ekstrakurikuler" },
  { value: "A", label: "Akreditasi" },
] as const;
