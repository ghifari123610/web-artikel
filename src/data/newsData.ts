import politicsImage from "@/assets/bendera tercinta.jpg";
import techImage from "@/assets/news-tech.jpg";
import healthImage from "@/assets/news-health.jpg";
import sportsImage from "@/assets/news-sports.jpg";
import economyImage from "@/assets/news-economy.jpg";

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  image: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
}

export const newsData: NewsArticle[] = [
  {
    id: "1",
    title: "Sebentar lagi kita akan memperingati HUT RI ke-80",
    summary: "Indonesia akan memperingati ulang tahun nya yg ke 80, namun apa saja yg sudah kita persiap kan untuk menyambut nya?",
    image: politicsImage,
    category: "Politik",
    author: "Ahmad Sutrisno",
    publishedAt: "2 jam lalu",
    readTime: "5 menit",
    featured: true
  },
  {
    id: "2", 
    title: "Startup Fintech Indonesia Raih Investasi Rp 500 Miliar",
    summary: "Sebuah startup fintech asal Indonesia berhasil meraih pendanaan seri B senilai Rp 500 miliar dari investor regional. Dana tersebut akan digunakan untuk ekspansi ke negara Asia Tenggara lainnya.",
    image: techImage,
    category: "Teknologi",
    author: "Sarah Wijaya",
    publishedAt: "4 jam lalu", 
    readTime: "3 menit"
  },
  {
    id: "3",
    title: "Kemenkes Luncurkan Program Vaksinasi COVID-19 Generasi Baru",
    summary: "Kementerian Kesehatan meluncurkan program vaksinasi menggunakan vaksin COVID-19 generasi terbaru yang diklaim lebih efektif melawan varian baru virus corona.",
    image: healthImage,
    category: "Kesehatan",
    author: "Dr. Rina Kusuma",
    publishedAt: "6 jam lalu",
    readTime: "4 menit"
  },
  {
    id: "4",
    title: "Timnas Indonesia Lolos ke Semifinal Piala Asia U-23",
    summary: "Tim nasional Indonesia U-23 berhasil mengalahkan Korea Selatan dengan skor 2-1 dan melaju ke semifinal Piala Asia U-23. Prestasi ini menjadi yang terbaik dalam 10 tahun terakhir.",
    image: sportsImage,
    category: "Olahraga", 
    author: "Budi Santoso",
    publishedAt: "1 hari lalu",
    readTime: "3 menit"
  },
  {
    id: "5",
    title: "Bank Indonesia Pertahankan Suku Bunga Acuan di Level 5.75%",
    summary: "Dalam rapat dewan gubernur bulanan, Bank Indonesia memutuskan untuk mempertahankan BI 7-Day Reverse Repo Rate pada level 5.75% untuk mendukung stabilitas nilai tukar rupiah.",
    image: economyImage,
    category: "Ekonomi",
    author: "Linda Sari",
    publishedAt: "1 hari lalu", 
    readTime: "4 menit"
  },
  {
    id: "6",
    title: "Jakarta Smart City: Implementasi IoT untuk Transportasi Publik",
    summary: "Pemerintah DKI Jakarta meluncurkan sistem IoT terintegrasi untuk mengoptimalkan transportasi publik. Sistem ini memungkinkan monitoring real-time dan prediksi kepadatan penumpang.",
    image: techImage,
    category: "Teknologi",
    author: "Andi Pratama",
    publishedAt: "2 hari lalu",
    readTime: "5 menit"
  },
  {
    id: "7",
    title: "Kasus DBD Meningkat 40% di Musim Hujan Tahun Ini",
    summary: "Kementerian Kesehatan melaporkan peningkatan kasus demam berdarah dengue sebesar 40% dibandingkan periode yang sama tahun lalu. Masyarakat diminta waspada dan lakukan 3M Plus.",
    image: healthImage,
    category: "Kesehatan",
    author: "Dr. Fitri Handayani",
    publishedAt: "2 hari lalu",
    readTime: "3 menit"
  },
  {
    id: "8",
    title: "UMKM Indonesia Tumbuh 25% Pasca Program Digitalisasi",
    summary: "Data Kementerian Koperasi dan UKM menunjukkan pertumbuhan UMKM mencapai 25% setelah program digitalisasi massif. Platform e-commerce lokal menjadi katalis utama pertumbuhan ini.",
    image: economyImage,
    category: "Ekonomi",
    author: "Sari Indrawati",
    publishedAt: "3 hari lalu",
    readTime: "4 menit"
  }
];