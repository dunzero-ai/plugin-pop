import { useState, useEffect } from "react";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";

const LanguageSelector = () => {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  ];

  const handleLanguageChange = (langCode: 'en' | 'hi' | 'mr') => {
    setLanguage(langCode);
    setOpen(false);
  };

  useEffect(() => {
    setOpen(true);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="border-2 border-primary/30 bg-background/80 backdrop-blur-sm hover:bg-primary/10 hover:scale-110 transition-all"
          aria-label="Select Language"
        >
          <Languages className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-background/95 backdrop-blur-xl border-2 border-primary/30">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold gradient-text">
            {t('language.select')}
          </DialogTitle>
          <p className="text-sm text-muted-foreground mt-2">
            {t('language.subtitle')}
          </p>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code as 'en' | 'hi' | 'mr')}
              variant={language === lang.code ? "default" : "outline"}
              className={`justify-start text-lg h-16 ${
                language === lang.code
                  ? "gradient-accent shadow-rainbow border-0"
                  : "border-2 border-primary/30 hover:border-primary hover:bg-primary/10"
              }`}
            >
              <span className="text-3xl mr-3">{lang.flag}</span>
              <span className="font-semibold">{lang.name}</span>
            </Button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground text-center">
          {t('language.note')}
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default LanguageSelector;
