import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { Globe, Zap, Cpu, Rocket } from "lucide-react";

interface PricingModel {
  name: string;
  modelId: string;
  inputPrice: string;
  outputPrice: string;
  context: string;
}

interface PricingTier {
  tier: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  models: PricingModel[];
  exampleCost: string;
  useCases: string;
  gradient: string;
}

export default function Home() {
  const { language, toggleLanguage, t } = useLanguage();

  const pricingTiers: PricingTier[] = [
    {
      tier: 1,
      title: t("tier1Title"),
      subtitle: t("tier1Subtitle"),
      icon: <Cpu className="w-8 h-8" />,
      gradient: "from-cyan-500 to-blue-500",
      models: [
        {
          name: t("orenixFlash"),
          modelId: "qwen-flash",
          inputPrice: "0.38 SAR",
          outputPrice: "3.00 SAR",
          context: "1M",
        },
        {
          name: t("orenixTurbo"),
          modelId: "qwen-turbo",
          inputPrice: "0.38 SAR",
          outputPrice: "1.50 SAR",
          context: "1M",
        },
        {
          name: t("orenixCoderFlash"),
          modelId: "qwen3-coder-flash",
          inputPrice: "2.25 SAR",
          outputPrice: "11.25 SAR",
          context: "1M",
        },
      ],
      exampleCost: "0.19 SAR",
      useCases: t("tier1UseCases"),
    },
    {
      tier: 2,
      title: t("tier2Title"),
      subtitle: t("tier2Subtitle"),
      icon: <Zap className="w-8 h-8" />,
      gradient: "from-blue-500 to-purple-500",
      models: [
        {
          name: t("orenixPlus"),
          modelId: "qwen-plus",
          inputPrice: "3.00 SAR",
          outputPrice: "9.00 SAR",
          context: "1M",
        },
        {
          name: t("orenixCoderPlus"),
          modelId: "qwen3-coder-plus",
          inputPrice: "7.50 SAR",
          outputPrice: "37.50 SAR",
          context: "1M",
        },
        {
          name: t("orenixVisionPlus"),
          modelId: "qwen3-vl-plus",
          inputPrice: "1.50 SAR",
          outputPrice: "12.00 SAR",
          context: "262K",
        },
      ],
      exampleCost: "0.75 SAR",
      useCases: t("tier2UseCases"),
    },
    {
      tier: 3,
      title: t("tier3Title"),
      subtitle: t("tier3Subtitle"),
      icon: <Rocket className="w-8 h-8" />,
      gradient: "from-purple-500 to-pink-500",
      models: [
        {
          name: t("orenixMax"),
          modelId: "qwen3-max",
          inputPrice: "9.00 SAR",
          outputPrice: "45.00 SAR",
          context: "262K",
        },
        {
          name: t("orenixMaxLegacy"),
          modelId: "qwen-max",
          inputPrice: "9.00 SAR",
          outputPrice: "45.00 SAR",
          context: "1M",
        },
        {
          name: t("orenixCoderUltimate"),
          modelId: "qwen3-coder-480b-a35b-instruct",
          inputPrice: "11.25 SAR",
          outputPrice: "56.25 SAR",
          context: "262K",
        },
        {
          name: t("orenixQuantumReasoning"),
          modelId: "qwq-plus",
          inputPrice: "6.00 SAR",
          outputPrice: "18.00 SAR",
          context: "131K",
        },
      ],
      exampleCost: "3.15 SAR",
      useCases: t("tier3UseCases"),
    },
  ];

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="border-b border-primary/20 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="/orenix-logo.jpg" 
                alt="Orenix AI Labs" 
                className="h-12 w-12 rounded-lg object-cover"
              />
              <div>
                <h1 className="text-2xl font-bold neon-text">{t("title")}</h1>
                <p className="text-sm text-muted-foreground">{t("subtitle")}</p>
              </div>
            </div>
            <Button
              onClick={toggleLanguage}
              variant="outline"
              size="lg"
              className="gap-2 border-primary/50 hover:bg-primary/10"
            >
              <Globe className="w-4 h-4" />
              {language === "en" ? t("switchToArabic") : t("switchToEnglish")}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 space-y-16">
        {/* Pricing Tiers */}
        {pricingTiers.map((tier) => (
          <section key={tier.tier} className="space-y-6">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${tier.gradient}`}>
                {tier.icon}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary">{tier.title}</h2>
                <p className="text-lg text-muted-foreground">{tier.subtitle}</p>
              </div>
            </div>

            <Card className="card-glow border-primary/30 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-primary/20">
                        <th className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-semibold text-primary`}>
                          {t("model")}
                        </th>
                        <th className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-semibold text-primary`}>
                          {t("modelId")}
                        </th>
                        <th className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-semibold text-primary`}>
                          {t("inputPrice")}
                        </th>
                        <th className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-semibold text-primary`}>
                          {t("outputPrice")}
                        </th>
                        <th className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-semibold text-primary`}>
                          {t("context")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {tier.models.map((model, idx) => (
                        <tr key={idx} className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                          <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-medium`}>
                            {model.name}
                          </td>
                          <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 text-muted-foreground font-mono text-sm`}>
                            {model.modelId}
                          </td>
                          <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 text-secondary font-semibold`}>
                            {model.inputPrice}
                          </td>
                          <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 text-secondary font-semibold`}>
                            {model.outputPrice}
                          </td>
                          <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4`}>
                            <Badge variant="outline" className="border-primary/50">
                              {model.context}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <span className="text-sm text-muted-foreground">{t("exampleCost")}: </span>
                      <span className="text-sm text-muted-foreground">{t("exampleCalc")} = </span>
                      <span className="text-2xl font-bold text-primary">{tier.exampleCost}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-lg bg-muted/50">
                  <p className={`text-sm ${language === "ar" ? "text-right" : "text-left"}`}>
                    {tier.useCases}
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        ))}

        {/* Savings Comparison */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-center text-primary">{t("savingsTitle")}</h2>
          <Card className="card-glow border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-primary/20">
                      <th className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-semibold text-primary`}>
                        {t("tier")}
                      </th>
                      <th className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-semibold text-primary`}>
                        {t("costFor")}
                      </th>
                      <th className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-semibold text-primary`}>
                        {t("vsGodMode")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-medium`}>
                        🤖 {t("tier1Title").split(":")[1]}
                      </td>
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 text-secondary font-semibold`}>
                        0.19 SAR
                      </td>
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4`}>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                          {t("save")} 94%!
                        </Badge>
                      </td>
                    </tr>
                    <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-medium`}>
                        💪 {t("tier2Title").split(":")[1]}
                      </td>
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 text-secondary font-semibold`}>
                        0.75 SAR
                      </td>
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4`}>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                          {t("save")} 76%!
                        </Badge>
                      </td>
                    </tr>
                    <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 font-medium`}>
                        ⚡ {t("tier3Title").split(":")[1]}
                      </td>
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4 text-secondary font-semibold`}>
                        3.15 SAR
                      </td>
                      <td className={`${language === "ar" ? "text-right" : "text-left"} py-3 px-4`}>
                        <Badge variant="outline" className="border-primary/50">
                          {t("maxPerformance")}
                        </Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* API Configuration */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-center text-primary">{t("apiTitle")}</h2>
          <Card className="card-glow border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-primary">{t("apiTitle")}</CardTitle>
              <CardDescription>{t("pricingNote")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">{t("apiKey")}</label>
                <div className="p-3 rounded-lg bg-muted/50 border border-primary/20 font-mono text-sm break-all">
                  sk-177f788f227046a08b4e29c8f43ef8fb
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">{t("baseUrl")}</label>
                <div className="p-3 rounded-lg bg-muted/50 border border-primary/20 font-mono text-sm break-all">
                  https://dashscope-intl.aliyuncs.com/compatible-mode/v1
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-6 py-12">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="card-glow border-cyan-500/50 bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
              <CardHeader>
                <CardTitle className="text-cyan-400">{t("ctaTier1")}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="card-glow border-blue-500/50 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
              <CardHeader>
                <CardTitle className="text-blue-400">{t("ctaTier2")}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="card-glow border-purple-500/50 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
              <CardHeader>
                <CardTitle className="text-purple-400">{t("ctaTier3")}</CardTitle>
              </CardHeader>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-primary/20 backdrop-blur-sm bg-background/80 py-8">
        <div className="container text-center space-y-2">
          <p className="text-sm text-muted-foreground">{t("allPricesSAR")}</p>
          <p className="text-sm text-muted-foreground">{t("exchangeRate")} • {t("pricingNote")}</p>
          <p className="text-xs text-muted-foreground mt-4">
            © 2025 Orenix AI Labs. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

