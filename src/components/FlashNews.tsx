import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const FlashNews = () => {
  const flashNews = [
    "Presiden RI menandatangani kebijakan baru untuk sektor teknologi",
    "Jakarta akan meluncurkan program smart city pada tahun 2025",
    "Tim nasional Indonesia lolos ke semifinal Asian Games",
    "Pemerintah umumkan stimulus ekonomi untuk UMKM"
  ];

  return (
    <div className="bg-gradient-to-r from-news-red to-red-600 text-white py-3">
      <div className="container mx-auto px-4">
        <div className="flex items-center">
          <Badge className="bg-white text-news-red font-bold mr-4 flex items-center gap-1">
            <Zap className="h-3 w-3" />
            FLASH
          </Badge>
          <div className="flex-1 overflow-hidden">
            <div className="animate-marquee whitespace-nowrap">
              {flashNews.map((news, index) => (
                <span key={index} className="mx-8 font-medium">
                  • {news}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashNews;