import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { SlotMachine } from "@/components/SlotMachine";
import { SpinWheel } from "@/components/SpinWheel";
import { ConfirmModal, PaymentModal, ThankYouModal } from "@/components/GameModals";

export function GamePage({ onNavigateHome }: { onNavigateHome: () => void }) {
  const [activeTab, setActiveTab] = useState<"slot" | "wheel">("slot");
  
  // Modal States
  const [wonAmount, setWonAmount] = useState<number | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);

  const handleWin = (amount: number) => {
    setWonAmount(amount);
    setIsConfirmOpen(true);
  };

  const handleConfirm = () => {
    setIsConfirmOpen(false);
    setTimeout(() => setIsPaymentOpen(true), 300);
  };

  const handlePaymentSuccess = () => {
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
    <div className="w-full min-h-screen flex flex-col pt-8 pb-16 px-4 sm:px-6 relative z-10">
      
      {/* Header & Nav */}
      <div className="flex items-center justify-between max-w-5xl mx-auto w-full mb-12">
        <button 
          onClick={onNavigateHome}
          className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors glass-panel px-4 py-2 rounded-full"
        >
          <ArrowLeft className="w-5 h-5" /> Kembali
        </button>
        <h2 className="text-2xl font-bold font-display text-white">Game Area 🎰</h2>
        <div className="w-[100px] hidden sm:block" /> {/* Spacer for centering */}
      </div>

      <div className="w-full flex flex-col items-center justify-center flex-1 max-w-5xl mx-auto">
        
        {/* Tabs */}
        <div className="glass-panel p-2 rounded-full mb-12 flex w-full max-w-sm relative z-20">
          <button
            onClick={() => setActiveTab("slot")}
            className={`flex-1 py-3 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
              activeTab === "slot" 
                ? "bg-primary text-white shadow-[0_0_20px_hsla(var(--primary)/0.6)]" 
                : "text-muted-foreground hover:text-white"
            }`}
          >
            🎰 Slot Machine
          </button>
          <button
            onClick={() => setActiveTab("wheel")}
            className={`flex-1 py-3 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
              activeTab === "wheel" 
                ? "bg-accent text-white shadow-[0_0_20px_hsla(var(--accent)/0.6)]" 
                : "text-muted-foreground hover:text-white"
            }`}
          >
            🎡 Spin Wheel
          </button>
        </div>

        {/* Game Container */}
        <div className="w-full animate-in fade-in zoom-in duration-500 flex flex-col items-center justify-center min-h-[500px]">
          {activeTab === "slot" ? (
            <SlotMachine onWin={handleWin} />
          ) : (
            <SpinWheel onWin={handleWin} />
          )}
        </div>

      </div>

      {/* Reuse Modals for Game Flow */}
      <ConfirmModal 
        isOpen={isConfirmOpen} 
        amount={wonAmount || 0} 
        itemName="hasil gacha kamu"
        icon="🎉"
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
