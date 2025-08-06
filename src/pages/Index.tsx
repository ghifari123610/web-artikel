import Header from "@/components/Header";
import FlashNews from "@/components/FlashNews";
import NewsCard from "@/components/NewsCard";
import Footer from "@/components/Footer";
import { newsData } from "@/data/newsData";

const Index = () => {
  const featuredNews = newsData.find(news => news.featured);
  const regularNews = newsData.filter(news => !news.featured);
  const topNews = regularNews.slice(0, 4);
  const otherNews = regularNews.slice(4);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <FlashNews />
      
      <main className="container mx-auto px-4 py-8">
        {/* Featured News */}
        {featuredNews && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-news-primary"></div>
              <h2 className="text-2xl font-bold">Berita Utama</h2>
            </div>
            <NewsCard {...featuredNews} />
          </section>
        )}

        {/* Top News Grid */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-news-secondary"></div>
            <h2 className="text-2xl font-bold">Berita Terkini</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topNews.map((news) => (
              <NewsCard key={news.id} {...news} />
            ))}
          </div>
        </section>

        {/* Other News */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-news-green"></div>
            <h2 className="text-2xl font-bold">Berita Lainnya</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherNews.map((news) => (
              <NewsCard key={news.id} {...news} />
            ))}
          </div>
        </section>

        {/* Categories Section */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-news-red"></div>
            <h2 className="text-2xl font-bold">Kategori Populer</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "Politik", count: "245 berita", color: "bg-news-red" },
              { name: "Ekonomi", count: "189 berita", color: "bg-news-green" },
              { name: "Teknologi", count: "156 berita", color: "bg-news-primary" },
              { name: "Olahraga", count: "134 berita", color: "bg-news-secondary" },
              { name: "Kesehatan", count: "98 berita", color: "bg-emerald-500" },
              { name: "Hiburan", count: "87 berita", color: "bg-purple-500" }
            ].map((category) => (
              <div
                key={category.name}
                className={`${category.color} text-white p-6 rounded-lg cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105`}
              >
                <h3 className="font-bold text-lg mb-1">{category.name}</h3>
                <p className="text-sm opacity-90">{category.count}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
