import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";

const Navbar = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
  return <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-primary/20" : "bg-background/70 backdrop-blur-sm"}`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => scrollToSection("home")} className="text-2xl font-display font-semibold bg-gradient-to-r from-primary via-accent to-accent-secondary bg-clip-text text-transparent hover:scale-105 transition-transform">
            PluginPop
          </button>

          <div className="hidden md:flex items-center gap-6">
            {["home", "about", "services", "portfolio", "testimonials", "contact"].map(item => <button key={item} onClick={() => scrollToSection(item)} className="text-foreground/80 hover:text-primary transition-all capitalize relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-primary after:to-accent after:transition-all hover:after:w-full">
                {t(`nav.${item}`)}
              </button>)}
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Button onClick={() => window.open("https://wa.me/918970525718", "_blank")} className="gradient-accent shadow-glow-accent border-0 hover:scale-105 transition-transform">
              <MessageCircle className="mr-2 h-4 w-4" />
              {t('hero.cta1')}
            </Button>
          </div>
        </div>
      </div>
    </nav>;
};
export default Navbar;