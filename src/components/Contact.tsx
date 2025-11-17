import { Button } from "@/components/ui/button";
import { MessageCircle, Calendar, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();

  const details = [
    {
      title: t('contact.details.whatsapp.title'),
      description: t('contact.details.whatsapp.description'),
      icon: MessageCircle,
    },
    {
      title: t('contact.details.email.title'),
      description: t('contact.details.email.description'),
      icon: Mail,
    },
    {
      title: t('contact.details.location.title'),
      description: t('contact.details.location.description'),
      icon: MapPin,
    },
  ];
  
  return <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground font-display">
            {t('contact.title')}
          </h2>
          
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            {t('contact.description')}
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {details.map((item, index) => (
              <div key={index} className="p-6 rounded-2xl border border-primary/20 bg-white/70 dark:bg-card shadow-md text-left">
                <item.icon className="h-6 w-6 text-primary mb-3" />
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2">{item.title}</p>
                <p className="text-base text-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
            <Button size="lg" onClick={() => window.open("https://wa.me/918970525718", "_blank")} className="gradient-accent shadow-rainbow text-lg border-0 hover:scale-110 transition-transform animate-pulse-glow">
              <MessageCircle className="mr-2 h-5 w-5 animate-bounce-subtle" />
              {t('contact.cta1')}
            </Button>
            
            <Button size="lg" variant="outline" onClick={() => window.open("https://wa.me/918970525718?text=Hi%20PluginPop%2C%20I%27d%20like%20to%20book%20a%20free%20consultation.", "_blank")} className="text-lg border-2 border-primary text-primary hover:bg-primary/10 hover:scale-110 transition-all">
              <Calendar className="mr-2 h-5 w-5" />
              {t('contact.cta2')}
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default Contact;