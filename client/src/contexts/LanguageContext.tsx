import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Header
    title: "ORENIX AI LABS",
    subtitle: "AI Model Pricing Catalog",
    
    // Language toggle
    switchToArabic: "العربية",
    switchToEnglish: "English",
    
    // Pricing tiers
    tier1Title: "TIER 1: AGENT MODE",
    tier1Subtitle: "Ultra Budget-Friendly",
    tier2Title: "TIER 2: MIGHTY AGENT MODE",
    tier2Subtitle: "Balanced Performance",
    tier3Title: "TIER 3: GOD MODE",
    tier3Subtitle: "Maximum Power",
    
    // Table headers
    model: "Model",
    modelId: "Model ID",
    inputPrice: "Input/M tokens",
    outputPrice: "Output/M tokens",
    context: "Context",
    
    // Models
    orenixFlash: "Orenix Flash",
    orenixTurbo: "Orenix Turbo",
    orenixCoderFlash: "Orenix Coder Flash",
    orenixPlus: "Orenix Plus",
    orenixCoderPlus: "Orenix Coder Plus",
    orenixVisionPlus: "Orenix Vision Plus",
    orenixMax: "Orenix Max",
    orenixMaxLegacy: "Orenix Max Legacy",
    orenixCoderUltimate: "Orenix Coder Ultimate",
    orenixQuantumReasoning: "Orenix Quantum Reasoning",
    
    // Example costs
    exampleCost: "Example Cost",
    exampleCalc: "100K input + 50K output",
    
    // Use cases
    useCasesTitle: "Which Tier For You?",
    tier1UseCases: "Simple chatbots • Basic text generation • Quick code completions • High-volume simple tasks",
    tier2UseCases: "Complex reasoning • Advanced coding • Image analysis (OCR) • Multi-step problems",
    tier3UseCases: "Mission-critical work • 480B coding model • Math reasoning • Maximum accuracy",
    
    // Savings
    savingsTitle: "Savings Comparison",
    tier: "Tier",
    costFor: "Cost for 100K+50K",
    vsGodMode: "vs God Mode",
    save: "Save",
    maxPerformance: "Max Performance",
    
    // Footer
    allPricesSAR: "All prices in Saudi Riyal (SAR)",
    exchangeRate: "Exchange Rate: 1 USD = 3.75 SAR",
    pricingNote: "Our Pricing = Alibaba Price × 2",
    
    // API Section
    apiTitle: "API Configuration",
    apiKey: "API Key",
    baseUrl: "Base URL",
    
    // CTA
    ctaTier1: "START SAVING WITH TIER 1!",
    ctaTier2: "BALANCE COST WITH TIER 2!",
    ctaTier3: "GO MAXIMUM WITH TIER 3!",
  },
  ar: {
    // Header
    title: "مختبرات أورينكس للذكاء الاصطناعي",
    subtitle: "كتالوج أسعار نماذج الذكاء الاصطناعي",
    
    // Language toggle
    switchToArabic: "العربية",
    switchToEnglish: "English",
    
    // Pricing tiers
    tier1Title: "المستوى 1: وضع الوكيل",
    tier1Subtitle: "صديق للميزانية للغاية",
    tier2Title: "المستوى 2: وضع الوكيل القوي",
    tier2Subtitle: "أداء متوازن",
    tier3Title: "المستوى 3: الوضع الإلهي",
    tier3Subtitle: "أقصى قوة",
    
    // Table headers
    model: "النموذج",
    modelId: "معرف النموذج",
    inputPrice: "الإدخال/مليون رمز",
    outputPrice: "الإخراج/مليون رمز",
    context: "السياق",
    
    // Models
    orenixFlash: "أورينكس فلاش",
    orenixTurbo: "أورينكس تيربو",
    orenixCoderFlash: "أورينكس كودر فلاش",
    orenixPlus: "أورينكس بلس",
    orenixCoderPlus: "أورينكس كودر بلس",
    orenixVisionPlus: "أورينكس فيجن بلس",
    orenixMax: "أورينكس ماكس",
    orenixMaxLegacy: "أورينكس ماكس القديم",
    orenixCoderUltimate: "أورينكس كودر النهائي",
    orenixQuantumReasoning: "أورينكس الاستدلال الكمي",
    
    // Example costs
    exampleCost: "مثال التكلفة",
    exampleCalc: "100 ألف إدخال + 50 ألف إخراج",
    
    // Use cases
    useCasesTitle: "أي مستوى لك؟",
    tier1UseCases: "روبوتات الدردشة البسيطة • توليد النصوص الأساسية • إكمال الأكواد السريعة • المهام البسيطة عالية الحجم",
    tier2UseCases: "التفكير المعقد • البرمجة المتقدمة • تحليل الصور (OCR) • المشاكل متعددة الخطوات",
    tier3UseCases: "العمل الحرج • نموذج برمجة 480 مليار • الاستدلال الرياضي • أقصى دقة",
    
    // Savings
    savingsTitle: "مقارنة التوفير",
    tier: "المستوى",
    costFor: "التكلفة لـ 100 ألف + 50 ألف",
    vsGodMode: "مقابل الوضع الإلهي",
    save: "وفر",
    maxPerformance: "أقصى أداء",
    
    // Footer
    allPricesSAR: "جميع الأسعار بالريال السعودي",
    exchangeRate: "سعر الصرف: 1 دولار = 3.75 ريال",
    pricingNote: "أسعارنا = سعر علي بابا × 2",
    
    // API Section
    apiTitle: "إعدادات واجهة برمجة التطبيقات",
    apiKey: "مفتاح API",
    baseUrl: "عنوان URL الأساسي",
    
    // CTA
    ctaTier1: "ابدأ التوفير مع المستوى 1!",
    ctaTier2: "وازن التكلفة مع المستوى 2!",
    ctaTier3: "اذهب للحد الأقصى مع المستوى 3!",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    // Update document direction and lang attribute
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

