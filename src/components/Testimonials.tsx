import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Testimonials = () => {
  const { t } = useLanguage();
  
  const testimonials = [
    {
      name: t('testimonials.client1.name'),
      business: t('testimonials.client1.company'),
      text: t('testimonials.client1.text'),
      rating: 5,
    },
    {
      name: t('testimonials.client2.name'),
      business: t('testimonials.client2.company'),
      text: t('testimonials.client2.text'),
      rating: 5,
    },
    {
      name: t('testimonials.client3.name'),
      business: t('testimonials.client3.company'),
      text: t('testimonials.client3.text'),
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground font-display">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="group p-6 hover:shadow-glow transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-accent/30 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex mb-4 group-hover:scale-110 transition-transform duration-300">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent animate-pulse-glow" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-4 italic group-hover:text-foreground transition-colors">"{testimonial.text}"</p>
              
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-primary">{testimonial.business}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
