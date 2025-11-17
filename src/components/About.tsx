import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground font-display">
            {t('about.title')}
          </h2>
          
          <p className="text-lg text-muted-foreground mb-6">
            {t('about.description')}
          </p>
          
          <p className="text-xl font-semibold text-primary">
            {t('about.mission')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
