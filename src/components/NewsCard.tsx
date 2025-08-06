import { Clock, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface NewsCardProps {
  title: string;
  summary: string;
  image: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
}

const NewsCard = ({
  title,
  summary,
  image,
  category,
  author,
  publishedAt,
  readTime,
  featured = false
}: NewsCardProps) => {
  const getCategoryColor = (cat: string) => {
    const colors: { [key: string]: string } = {
      "Politik": "bg-news-red",
      "Ekonomi": "bg-news-green", 
      "Teknologi": "bg-news-primary",
      "Olahraga": "bg-news-secondary",
      "Kesehatan": "bg-emerald-500"
    };
    return colors[cat] || "bg-gray-500";
  };

  return (
    <Card className={`group cursor-pointer transition-all duration-300 hover:shadow-lg ${
      featured ? "shadow-featured" : "shadow-card"
    }`}>
      <CardContent className="p-0">
        <div className={featured ? "md:flex" : ""}>
          {/* Image */}
          <div className={`relative overflow-hidden ${
            featured ? "md:w-1/2" : "aspect-video"
          }`}>
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <Badge 
              className={`absolute top-3 left-3 ${getCategoryColor(category)} text-white border-0`}
            >
              {category}
            </Badge>
          </div>
          
          {/* Content */}
          <div className={`p-4 ${featured ? "md:w-1/2" : ""}`}>
            <h3 className={`font-bold mb-2 group-hover:text-news-primary transition-colors ${
              featured ? "text-xl md:text-2xl" : "text-lg"
            }`}>
              {title}
            </h3>
            
            <p className="text-muted-foreground mb-3 line-clamp-2">
              {summary}
            </p>
            
            {/* Meta Info */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  <span>{author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{readTime}</span>
                </div>
              </div>
              <span>{publishedAt}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NewsCard;