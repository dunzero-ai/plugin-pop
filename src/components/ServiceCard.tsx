import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

const ServiceCard = ({ icon: Icon, title, description, features }: ServiceCardProps) => {
  return (
    <Card className="group p-6 hover:shadow-rainbow transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-primary/30 gradient-card overflow-hidden relative">
      {/* Animated gradient overlay on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 gradient-animated transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
            <Icon className="h-7 w-7 text-white" />
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-3 text-foreground bg-gradient-to-r from-primary to-accent bg-clip-text group-hover:text-transparent transition-all duration-300 font-display">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              <span className="text-accent mr-2 font-bold">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};

export default ServiceCard;
