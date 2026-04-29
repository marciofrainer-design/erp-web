import { useTranslation } from "react-i18next";
import type { AppLanguage } from "@/i18n/resources";
import { motion } from "motion/react";
import Icon_BR from "@/assets/flags/BR.png";
import Icon_EN from "@/assets/flags/EN.png";
import Icon_ES from "@/assets/flags/ES.png";

interface Language {
  code: AppLanguage;
  flag: string;
  name: string;
  imagePath: string;
}

const LANGUAGES: Language[] = [
  { code: "pt-BR", flag: "🇧🇷", name: "Português", imagePath: Icon_BR },
  { code: "en-US", flag: "🇺🇸", name: "English", imagePath: Icon_EN },
  { code: "es-ES", flag: "🇪🇸", name: "Español", imagePath: Icon_ES },
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const handleLanguageChange = (languageCode: AppLanguage) => {
    void i18n.changeLanguage(languageCode);
  };

  return (
    <div className="flex items-center gap-2 px-2 py-1 mr-8 rounded-lg bg-surface-container-high/30">
      {LANGUAGES.map((lang) => (
        <motion.button
          key={lang.code}
          onClick={() => handleLanguageChange(lang.code)}
          className={`h-10 relative px-2 py-1 rounded transition-all cursor-pointer text-2xl ${
            i18n.language === lang.code
              ? "bg-primary/20 scale-110"
              : "hover:bg-primary/10"
          }`}
          title={lang.name}
          whileHover={{ scale: 1.25 }}
          whileTap={{ scale: 1.05 }}          
        >
          <img src={lang.imagePath} className="w-8 h-5"/>
          {i18n.language === lang.code && (
            <motion.div
              layoutId="active-language"
              className="absolute inset-0 rounded border-2 border-primary pointer-events-none"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
}
