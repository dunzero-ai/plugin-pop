import { Code, Search, MapPin, TrendingUp } from "lucide-react";
import ServiceCard from "./ServiceCard";
import { useLanguage } from "@/contexts/LanguageContext";

const Services = () => {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: Code,
      titleKey: 'services.website.title',
      descriptionKey: 'services.website.description',
      featureKeys: [
        'services.website.feature1',
        'services.website.feature2',
        'services.website.feature3',
      ],
    },
    {
      icon: Search,
      titleKey: 'services.seo.title',
      descriptionKey: 'services.seo.description',
      featureKeys: [
        'services.seo.feature1',
        'services.seo.feature2',
        'services.seo.feature3',
      ],
    },
    {
      icon: MapPin,
      titleKey: 'services.google.title',
      descriptionKey: 'services.google.description',
      featureKeys: [
        'services.google.feature1',
        'services.google.feature2',
        'services.google.feature3',
      ],
    },
    {
      icon: TrendingUp,
      titleKey: 'services.growth.title',
      descriptionKey: 'services.growth.description',
      featureKeys: [
        'services.growth.feature1',
        'services.growth.feature2',
        'services.growth.feature3',
      ],
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground font-display">{t('services.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              icon={service.icon}
              title={t(service.titleKey)}
              description={t(service.descriptionKey)}
              features={service.featureKeys.map((key) => t(key))}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
