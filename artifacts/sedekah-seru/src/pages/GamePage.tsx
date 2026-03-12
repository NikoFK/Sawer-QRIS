import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { SlotMachine } from "@/components/SlotMachine";
import { SpinWheel } from "@/components/SpinWheel";
import { ConfirmModal, PaymentModal, ThankYouModal } from "@/components/GameModals";
import { playClick, playHover } from "@/utils/audio";

export function GamePage({ onNavigateHome }: { onNavigateHome: () => void }) {
  const [activeTab, setActiveTab] = useState<"slot" | "wheel">("slot");

  const [wonAmount, setWonAmount] = useState<number | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);

  const handleWin = (amount: number) => {
    setWonAmount(amount);
    setIsConfirmOpen(true);
  };

  const handleConfirm = () => {
    playClick();
    setIsConfirmOpen(false);
    setTimeout(() => setIsPaymentOpen(true), 300);
  };

  const handlePaymentSuccess = () => {
    playClick();
    setIsPaymentOpen(false);
    setTimeout(() => setIsThankYouOpen(true), 300);
  };

  const resetAllModals = () => {
    setIsConfirmOpen(false);
    setIsPaymentOpen(false);
    setIsThankYouOpen(false);
    setTimeout(() => setWonAmount(null), 300);
  };

  return (
    <div className="w-full min-h-screen flex flex-col pt-20 pb-16 px-4 sm:px-6 relative z-10">

      <div className="flex items-center justify-between max-w-5xl mx-auto w-full mb-10">
        <button
          onClick={() => { playClick(); onNavigateHome(); }}
          onMouseEnter={playHover}
          className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors glass-panel px-4 py-2 rounded-full text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <h2 className="text-xl font-bold font-display gradient-text-gold">🎰 Game Sedekah</h2>
        <div className="w-[90px] hidden sm:block" />
      </div>

      <div className="w-full flex flex-col items-center justify-center flex-1 max-w-5xl mx-auto">

        <div className="glass-panel p-1.5 rounded-full mb-10 flex w-full max-w-sm">
          {(["slot", "wheel"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => { playClick(); setActiveTab(tab); }}
              onMouseEnter={playHover}
              className="flex-1 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300"
              style={activeTab === tab ? {
                background: tab === "slot"
                  ? "linear-gradient(135deg, hsl(142,70%,30%) 0%, hsl(142,70%,48%) 100%)"
                  : "linear-gradient(135deg, hsl(45,95%,38%) 0%, hsl(45,95%,52%) 100%)",
                color: "#0a2010",
                boxShadow: tab === "slot"
                  ? "0 0 20px hsla(142,70%,45%,0.5)"
                  : "0 0 20px hsla(45,95%,52%,0.5)"
              } : { color: "hsl(142,20%,55%)" }}
            >
              {tab === "slot" ? "🎰 Slot Machine" : "🎡 Spin Wheel"}
            </button>
          ))}
        </div>

        <div className="w-full flex flex-col items-center justify-center min-h-[500px]">
          {activeTab === "slot" ? (
            <SlotMachine onWin={handleWin} />
          ) : (
            <SpinWheel onWin={handleWin} />
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={isConfirmOpen}
        amount={wonAmount || 0}
        itemName="hasil spin kamu"
        icon="🎰"
        onConfirm={handleConfirm}
        onCancel={resetAllModals}
      />
      <PaymentModal
        isOpen={isPaymentOpen}
        amount={wonAmount || 0}
        onSuccess={handlePaymentSuccess}
        onCancel={resetAllModals}
      />
      <ThankYouModal
        isOpen={isThankYouOpen}
        amount={wonAmount || 0}
        onClose={resetAllModals}
      />
    </div>
  );
}
