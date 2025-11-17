import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppFloat = () => {
  return (
    <Button
      onClick={() => window.open("https://wa.me/918970525718", "_blank")}
      className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-rainbow gradient-accent z-50 p-0 hover:scale-110 transition-transform animate-pulse-glow border-2 border-white/30"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 animate-bounce-subtle" />
    </Button>
  );
};

export default WhatsAppFloat;
