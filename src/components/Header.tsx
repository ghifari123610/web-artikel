import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/logo.png";

const Header = () => {
  const categories = [
    "Beranda",
    "Politik", 
    "Ekonomi",
    "Teknologi",
    "Olahraga", 
    "Kesehatan",
    "Hiburan",
    "Dunia"
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
      {/* Top Bar */}
      <div className="bg-news-primary text-white">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span>🔴 LIVE</span>
              <span>Senin, 5 Agustus 2025</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                Daftar
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                Masuk
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="Nusantara News" className="h-12 md:h-16" />
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Cari berita..." 
                className="pl-10 bg-secondary/50"
              />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-news-primary">
        <div className="container mx-auto px-4">
          <div className="hidden md:flex items-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant="ghost"
                className="text-white hover:bg-white/20 rounded-none px-6 py-3 font-medium"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;