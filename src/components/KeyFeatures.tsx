import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { ScrollText, MessageCircle, Sparkles } from "lucide-react";

const KeyFeatures = () => {
  const { t } = useLanguage();

  const items = [
    {
      icon: ScrollText,
      title: t('features.navigation.title'),
      points: [
        t('features.navigation.point1'),
        t('features.navigation.point2'),
        t('features.navigation.point3'),
      ],
    },
    {
      icon: MessageCircle,
      title: t('features.whatsapp.title'),
      points: [
        t('features.whatsapp.point1'),
        t('features.whatsapp.point2'),
        t('features.whatsapp.point3'),
      ],
    },
    {
      icon: Sparkles,
      title: t('features.spa.title'),
      points: [
        t('features.spa.point1'),
        t('features.spa.point2'),
        t('features.spa.point3'),
      ],
    },
  ];

  return (
    <section id="features" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-sm text-muted-foreground mb-3">
            SPA EXPERIENCE
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            {t('features.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <Card
              key={item.title}
              className="p-6 border border-primary/20 bg-gradient-to-br from-white/80 to-white/40 dark:from-card dark:to-card shadow-lg hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4 font-display">
                {item.title}
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                {item.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;

