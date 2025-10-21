import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function MaintenancePopup() {
  const [open, setOpen] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    // Show popup on first load
    const hasSeenPopup = sessionStorage.getItem("hasSeenMaintenancePopup");
    if (!hasSeenPopup) {
      setOpen(true);
    }
  }, []);

  const handleClose = () => {
    setOpen(false);
    sessionStorage.setItem("hasSeenMaintenancePopup", "true");
  };

  const messages = {
    en: {
      title: "🚀 Coming Soon!",
      message: "HOLD ON! WE ARE IN PROCESS OF RELEASING",
      description: "We're working hard to bring you the best AI model pricing experience. Stay tuned!",
      button: "Got it!",
    },
    ar: {
      title: "🚀 قريباً!",
      message: "انتظر! نحن في عملية الإطلاق",
      description: "نحن نعمل بجد لنقدم لك أفضل تجربة لأسعار نماذج الذكاء الاصطناعي. ترقبوا!",
      button: "فهمت!",
    },
  };

  const currentMessages = messages[language];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md border-primary/50 bg-card/95 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary text-center neon-text">
            {currentMessages.title}
          </DialogTitle>
          <DialogDescription className="text-center space-y-4 pt-4">
            <div className="text-xl font-bold text-foreground">
              {currentMessages.message}
            </div>
            <div className="text-muted-foreground">
              {currentMessages.description}
            </div>
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center pt-4">
          <button
            onClick={handleClose}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
          >
            {currentMessages.button}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

