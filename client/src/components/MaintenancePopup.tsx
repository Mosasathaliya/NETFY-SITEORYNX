import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function MaintenancePopup() {
  const [open, setOpen] = useState(false);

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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md border-primary/50 bg-card/95 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary text-center neon-text">
            🚀 Coming Soon! • قريباً!
          </DialogTitle>
        </DialogHeader>
        <div className="text-center space-y-6 pt-4">
          {/* English Message */}
          <div className="space-y-2">
            <div className="text-xl font-bold text-foreground">
              HOLD ON! WE ARE IN PROCESS OF RELEASING
            </div>
            <div className="text-sm text-muted-foreground">
              We're working hard to bring you the best AI model pricing experience. Stay tuned!
            </div>
          </div>
          
          {/* Divider */}
          <div className="border-t border-primary/30"></div>
          
          {/* Arabic Message */}
          <div className="space-y-2" dir="rtl">
            <div className="text-xl font-bold text-foreground">
              انتظر! نحن في عملية الإطلاق
            </div>
            <div className="text-sm text-muted-foreground">
              نحن نعمل بجد لنقدم لك أفضل تجربة لأسعار نماذج الذكاء الاصطناعي. ترقبوا!
            </div>
          </div>
        </div>
        <div className="flex justify-center pt-4">
          <button
            onClick={handleClose}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
          >
            Got it! • فهمت!
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

