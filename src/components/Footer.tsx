import { Facebook, Twitter, Instagram, Youtube, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import logo from "@/assets/logo.png";

const Footer = () => {
  const footerSections = [
    {
      title: "Kategori",
      links: ["Politik", "Ekonomi", "Teknologi", "Olahraga", "Kesehatan", "Hiburan"]
    },
    {
      title: "Layanan",
      links: ["RSS Feed", "Newsletter", "Mobile App", "Notifikasi Push"]
    },
    {
      title: "Tentang Kami",
      links: ["Redaksi", "Kontak", "Karir", "Kebijakan Privasi", "Syarat & Ketentuan"]
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <img src={logo} alt="Nusantara News" className="h-12 mb-4 invert" />
            <p className="text-gray-300 mb-4">
              Portal berita terpercaya yang menyajikan informasi terkini dan akurat 
              dari seluruh Nusantara.
            </p>
            <div className="flex space-x-3">
              <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-gray-700" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm mb-4 md:mb-0">
            © 2025 Nusantara News. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm text-gray-300">
            <div className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              <span>redaksi@nusantaranews.com</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span>(021) 1234-5678</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;