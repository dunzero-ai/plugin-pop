import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-hero opacity-20" />
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{
      animationDelay: '2s'
    }} />
      <div className="absolute top-40 right-20 w-64 h-64 bg-accent-secondary/20 rounded-full blur-3xl animate-float" style={{
      animationDelay: '4s'
    }} />
      
      <div className="container mx-auto px-4 pt-40 pb-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center bg-white/40 dark:bg-background/40 backdrop-blur-sm rounded-3xl p-10 shadow-glow">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in font-display">
            <span className="bg-gradient-to-r from-primary via-accent to-accent-secondary bg-clip-text text-transparent animate-pulse-glow">
              {t('hero.headline')}
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-muted-foreground mb-8 animate-fade-in leading-relaxed" style={{
          animationDelay: '0.2s'
        }}>
            {t('hero.subheadline')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in" style={{
          animationDelay: '0.4s'
        }}>
            <Button size="lg" onClick={() => window.open("https://wa.me/918970525718", "_blank")} className="gradient-accent shadow-rainbow text-lg border-0 hover:scale-105 transition-transform">
              <MessageCircle className="mr-2 h-5 w-5" />
              {t('hero.cta1')}
            </Button>
            
            <Button size="lg" variant="outline" onClick={scrollToContact} className="text-lg border-2 border-primary text-primary hover:bg-primary/10 hover:scale-105 transition-all">
              {t('hero.cta2')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>;
};
export default Hero;