import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";

const Portfolio = () => {
  const { t } = useLanguage();
  
  const highlights = [
    t('portfolio.highlights.point1'),
    t('portfolio.highlights.point2'),
    t('portfolio.highlights.point3'),
    t('portfolio.highlights.point4'),
  ];

  const projects = [
    {
      titleKey: 'portfolio.client1.title',
      categoryKey: 'portfolio.client1.category',
      descriptionKey: 'portfolio.client1.description',
      tagKeys: [
        'portfolio.client1.tag1',
        'portfolio.client1.tag2',
        'portfolio.client1.tag3',
      ],
    },
    {
      titleKey: 'portfolio.client2.title',
      categoryKey: 'portfolio.client2.category',
      descriptionKey: 'portfolio.client2.description',
      tagKeys: [
        'portfolio.client2.tag1',
        'portfolio.client2.tag2',
        'portfolio.client2.tag3',
      ],
    },
    {
      titleKey: 'portfolio.client3.title',
      categoryKey: 'portfolio.client3.category',
      descriptionKey: 'portfolio.client3.description',
      tagKeys: [
        'portfolio.client3.tag1',
        'portfolio.client3.tag2',
        'portfolio.client3.tag3',
      ],
    },
    {
      titleKey: 'portfolio.client4.title',
      categoryKey: 'portfolio.client4.category',
      descriptionKey: 'portfolio.client4.description',
      tagKeys: [
        'portfolio.client4.tag1',
        'portfolio.client4.tag2',
        'portfolio.client4.tag3',
      ],
    },
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground font-display">
            {t('portfolio.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('portfolio.subtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {highlights.map((item) => (
              <span key={item} className="px-4 py-2 rounded-full bg-primary/5 text-sm text-primary border border-primary/20">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="group p-6 hover:shadow-rainbow transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-primary/30 animate-fade-in relative overflow-hidden"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-5 gradient-secondary transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="mb-4">
                  <Badge className="mb-2 gradient-accent border-0 shadow-glow-accent">
                    {t(project.categoryKey)}
                  </Badge>
                  <h3 className="text-xl font-bold text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {t(project.titleKey)}
                  </h3>
                </div>
                
                  <p className="text-muted-foreground mb-4 group-hover:text-foreground transition-colors">{t(project.descriptionKey)}</p>
                
                <div className="flex flex-wrap gap-2">
                    {project.tagKeys.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs border-primary/50 hover:bg-primary/10 transition-colors">
                      {t(tag)}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
