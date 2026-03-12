import { useState } from "react";
import { Search } from "lucide-react";
import { GiftCard } from "@/components/GiftCard";
import { ConfirmModal, PaymentModal, ThankYouModal } from "@/components/GameModals";

const UANG_GIFTS = [
  5000, 20000, 50000, 100000, 150000, 500000, 1000000, 
  2000000, 3000000, 4000000, 5000000, 10000000, 15000000, 20000000, 25000000
];

const BARANG_GIFTS = [
  { name: "Mainan Mobil", price: 150000, icon: "🚗" },
  { name: "Boneka", price: 100000, icon: "🧸" },
  { name: "Sepeda", price: 500000, icon: "🚲" },
  { name: "TV", price: 2000000, icon: "📺" },
  { name: "Kulkas", price: 3000000, icon: "🧊" },
  { name: "Laptop", price: 5000000, icon: "💻" },
  { name: "Emas", price: 10000000, icon: "🪙" },
];

export function Home({ onNavigateToGame }: { onNavigateToGame: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | "random">("asc");
  
  // Modal States
  const [selectedGift, setSelectedGift] = useState<{ amount: number, name?: string, icon?: string } | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);

  // Filter & Sort Logic
  const filteredUang = UANG_GIFTS.filter(amount => amount.toString().includes(searchQuery));
  const filteredBarang = BARANG_GIFTS.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.price.toString().includes(searchQuery)
  );

  const handleSort = (arr: number[]) => {
    if (sortOrder === "asc") return [...arr].sort((a, b) => a - b);
    if (sortOrder === "desc") return [...arr].sort((a, b) => b - a);
    return [...arr].sort(() => Math.random() - 0.5); // Random
  };

  const handleSortBarang = (arr: typeof BARANG_GIFTS) => {
    if (sortOrder === "asc") return [...arr].sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") return [...arr].sort((a, b) => b.price - a.price);
    return [...arr].sort(() => Math.random() - 0.5);
  };

  const displayUang = handleSort(filteredUang);
  const displayBarang = handleSortBarang(filteredBarang);

  // Actions
  const handleGiftClick = (amount: number, name?: string, icon?: string) => {
    setSelectedGift({ amount, name, icon });
    setIsConfirmOpen(true);
  };

  const handleConfirm = () => {
    setIsConfirmOpen(false);
    setTimeout(() => setIsPaymentOpen(true), 300); // Wait for exit animation
  };

  const handlePaymentSuccess = () => {
    setIsPaymentOpen(false);
    setTimeout(() => setIsThankYouOpen(true), 300);
  };

  const resetAllModals = () => {
    setIsConfirmOpen(false);
    setIsPaymentOpen(false);
    setIsThankYouOpen(false);
    setTimeout(() => setSelectedGift(null), 300);
  };

  return (
    <div className="w-full flex flex-col pt-24 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header Area */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter drop-shadow-2xl">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-[gradient_3s_linear_infinite] bg-[length:200%_auto]">
            Sedekah Seru
          </span>
          <span className="animate-float inline-block ml-2 text-white">🎁</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-medium">
          Berbagi kebaikan dengan cara yang menyenangkan
        </p>
      </div>

      {/* Control Bar */}
      <div className="glass-panel rounded-2xl p-4 md:p-6 mb-12 flex flex-col md:flex-row gap-4 items-center justify-between sticky top-4 z-30">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <input 
            type="text"
            placeholder="Cari nominal atau nama gift..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-input/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl pl-12 pr-4 py-3 text-foreground transition-all outline-none"
          />
        </div>
        
        <div className="flex bg-input/50 p-1 rounded-xl w-full md:w-auto">
          {(["asc", "desc", "random"] as const).map((order) => (
            <button
              key={order}
              onClick={() => setSortOrder(order)}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                sortOrder === order 
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_hsla(var(--primary)/0.5)]" 
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              {order === "asc" ? "Termurah" : order === "desc" ? "Termahal" : "Random"}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Sedekah Uang */}
      <div className="mb-16">
        <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
          <span className="text-4xl text-primary text-glow-primary">💰</span>
          Sedekah Uang
        </h2>
        {displayUang.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {displayUang.map((amount, idx) => (
              <GiftCard 
                key={`uang-${amount}-${idx}`} 
                amount={amount} 
                delay={idx * 0.05 > 0.5 ? 0.5 : idx * 0.05} // Cap delay
                onClick={() => handleGiftClick(amount)}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-10 bg-white/5 rounded-2xl border border-white/5">Tidak ada nominal yang sesuai pencarian.</p>
        )}
      </div>

      {/* Grid: Sedekah Barang */}
      <div className="mb-20">
        <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
          <span className="text-4xl text-accent text-glow-accent">🎁</span>
          Sedekah Barang
        </h2>
        {displayBarang.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {displayBarang.map((item, idx) => (
              <GiftCard 
                key={`barang-${item.name}-${idx}`} 
                amount={item.price} 
                name={item.name}
                icon={item.icon}
                delay={idx * 0.05 > 0.5 ? 0.5 : idx * 0.05}
                onClick={() => handleGiftClick(item.price, item.name, item.icon)}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-10 bg-white/5 rounded-2xl border border-white/5">Tidak ada barang yang sesuai pencarian.</p>
        )}
      </div>

      {/* Floating Action Button for Game */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-md">
        <button
          onClick={onNavigateToGame}
          className="w-full glass-panel-heavy rounded-full py-4 px-6 flex items-center justify-center gap-3 group hover:scale-105 active:scale-95 transition-all duration-300 border-primary/50"
        >
          <span className="text-3xl group-hover:rotate-180 transition-transform duration-500">🎰</span>
          <span className="text-xl font-bold font-display gradient-text-primary uppercase tracking-wider">
            Spin Sedekah!
          </span>
        </button>
      </div>

      {/* Render Modals */}
      <ConfirmModal 
        isOpen={isConfirmOpen} 
        amount={selectedGift?.amount || 0} 
        itemName={selectedGift?.name}
        icon={selectedGift?.icon}
        onConfirm={handleConfirm}
        onCancel={resetAllModals}
      />
      <PaymentModal 
        isOpen={isPaymentOpen} 
        amount={selectedGift?.amount || 0} 
        onSuccess={handlePaymentSuccess}
        onCancel={resetAllModals}
      />
      <ThankYouModal 
        isOpen={isThankYouOpen} 
        amount={selectedGift?.amount || 0} 
        onClose={resetAllModals}
      />

    </div>
  );
}
