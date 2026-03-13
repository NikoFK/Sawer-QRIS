import { useState } from "react";
import { Search } from "lucide-react";
import { GiftCard } from "@/components/GiftCard";
import { ConfirmModal, PaymentModal, ThankYouModal } from "@/components/GameModals";
import { playClick, playHover } from "@/utils/audio";

const UANG_GIFTS = [
  5000, 20000, 50000, 100000, 150000, 500000, 1000000,
  2000000, 3000000, 4000000, 5000000, 10000000, 15000000, 20000000, 25000000,
];

const BARANG_GIFTS = [
  { name: "Snack", price: 5000, icon: "🍿" },
  { name: "Kopi", price: 20000, icon: "☕" },
  { name: "Paket Makan", price: 50000, icon: "🍱" },
  { name: "Sembako Kecil", price: 100000, icon: "🛍️" },
  { name: "Paket Sembako", price: 150000, icon: "📦" },
  { name: "Sepatu Sekolah", price: 500000, icon: "👟" },
  { name: "Smartphone", price: 1000000, icon: "📱" },
  { name: "Laptop Bekas", price: 2000000, icon: "💻" },
  { name: "Sepeda", price: 3000000, icon: "🚲" },
  { name: "TV Kecil", price: 4000000, icon: "📺" },
  { name: "Laptop", price: 5000000, icon: "🖥️" },
  { name: "Laptop Bagus", price: 10000000, icon: "💎" },
  { name: "Motor Bekas", price: 15000000, icon: "🏍️" },
  { name: "Motor", price: 20000000, icon: "🛵" },
  { name: "Motor Baru", price: 25000000, icon: "🏎️" },
];

const FLOATING_EMOJIS = ["💵", "🎉", "💸", "🎊", "💰", "✨", "🎁", "💫"];

export function Home({ onNavigateToGame }: { onNavigateToGame: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | "random">("asc");

  const [selectedGift, setSelectedGift] = useState<{ amount: number; name?: string; icon?: string } | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);

  const filteredUang = UANG_GIFTS.filter((amount) =>
    amount.toString().includes(searchQuery.replace(/\D/g, "")) ||
    (searchQuery === "")
  );
  const filteredBarang = BARANG_GIFTS.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.price.toString().includes(searchQuery.replace(/\D/g, ""))
  );

  const sortNum = (arr: number[]) => {
    if (sortOrder === "asc") return [...arr].sort((a, b) => a - b);
    if (sortOrder === "desc") return [...arr].sort((a, b) => b - a);
    return [...arr].sort(() => Math.random() - 0.5);
  };
  const sortBarang = (arr: typeof BARANG_GIFTS) => {
    if (sortOrder === "asc") return [...arr].sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") return [...arr].sort((a, b) => b.price - a.price);
    return [...arr].sort(() => Math.random() - 0.5);
  };

  const displayUang = sortNum(filteredUang);
  const displayBarang = sortBarang(filteredBarang);

  const handleGiftClick = (amount: number, name?: string, icon?: string) => {
    playClick();
    setSelectedGift({ amount, name, icon });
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
    setTimeout(() => setSelectedGift(null), 300);
  };

  return (
    <div className="w-full flex flex-col pb-32 relative z-10">

      <div className="relative w-full overflow-hidden pt-24 pb-16 px-4 text-center"
        style={{
          background: "linear-gradient(180deg, rgba(5,30,15,0.0) 0%, rgba(5,30,15,0.6) 100%)",
        }}>

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {FLOATING_EMOJIS.map((emoji, i) => (
            <span
              key={i}
              className="absolute text-2xl opacity-20 animate-float select-none"
              style={{
                left: `${10 + i * 11}%`,
                top: `${15 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${3 + (i % 3)}s`,
              }}
            >{emoji}</span>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 mb-5 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
          style={{
            background: "linear-gradient(135deg, rgba(50,200,80,0.15), rgba(200,160,10,0.15))",
            border: "1px solid rgba(50,200,80,0.35)",
            color: "hsl(142,70%,60%)",
            boxShadow: "0 0 20px rgba(50,200,80,0.12)"
          }}>
          🎉 Platform Saweran Seru
        </div>

        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">
          <span className="gradient-text-primary">Sawer Seru</span>
          <span className="ml-3 inline-block animate-float">🎁</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-lg mx-auto mb-3">
          Sawer ke kreator & teman favoritmu dengan cara yang <span className="gradient-text-gold font-bold">super seru!</span>
        </p>

        <div className="flex flex-wrap gap-2 justify-center mt-4">
          {["💸 QRIS Otomatis", "🎰 Spin untuk Nominal", "🎡 Roda Keberuntungan"].map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full text-xs font-bold"
              style={{
                background: "rgba(50,200,80,0.08)",
                border: "1px solid rgba(50,200,80,0.2)",
                color: "hsl(142,60%,55%)"
              }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">

        <div className="rounded-2xl p-4 md:p-5 mb-12 flex flex-col md:flex-row gap-4 items-center justify-between sticky top-4 z-30"
          style={{
            background: "rgba(5,20,10,0.85)",
            border: "1px solid rgba(50,200,80,0.25)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 30px rgba(50,200,80,0.06)"
          }}>
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Cari nominal atau nama sawer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl pl-12 pr-4 py-3 text-foreground transition-all outline-none"
              style={{
                background: "rgba(5,25,12,0.8)",
                border: "1px solid rgba(50,200,80,0.25)",
              }}
            />
          </div>
          <div className="flex p-1 rounded-xl w-full md:w-auto gap-1"
            style={{ background: "rgba(5,25,12,0.6)" }}>
            {(["asc", "desc", "random"] as const).map((order) => (
              <button
                key={order}
                onMouseEnter={playHover}
                onClick={() => { playClick(); setSortOrder(order); }}
                className="flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all"
                style={sortOrder === order ? {
                  background: "linear-gradient(135deg, hsl(142,70%,35%) 0%, hsl(142,70%,45%) 100%)",
                  color: "#0a2010",
                  boxShadow: "0 0 15px hsla(142,70%,45%,0.4)"
                } : { color: "hsl(142,20%,55%)" }}
              >
                {order === "asc" ? "💚 Termurah" : order === "desc" ? "🔥 Termahal" : "🎲 Random"}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-1.5 h-10 rounded-full" style={{ background: "linear-gradient(180deg, hsl(45,95%,52%), hsl(45,95%,35%))" }} />
            <h2 className="text-2xl font-display font-bold flex items-center gap-3">
              <span className="text-3xl animate-float">💵</span>
              <span className="gradient-text-gold">Sawer Uang</span>
              <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-bold"
                style={{ background: "rgba(200,160,10,0.15)", color: "hsl(45,95%,60%)", border: "1px solid rgba(200,160,10,0.3)" }}>
                {displayUang.length} nominal
              </span>
            </h2>
          </div>
          {displayUang.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {displayUang.map((amount, idx) => (
                <GiftCard
                  key={`uang-${amount}-${idx}`}
                  amount={amount}
                  delay={Math.min(idx * 0.04, 0.4)}
                  onClick={() => handleGiftClick(amount)}
                />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-10 glass-panel rounded-2xl">Tidak ada nominal yang sesuai pencarian.</p>
          )}
        </div>

        <div className="w-full h-px mb-16"
          style={{ background: "linear-gradient(90deg, transparent, rgba(50,200,80,0.3), rgba(200,160,10,0.3), transparent)" }} />

        <div className="mb-20">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-1.5 h-10 rounded-full" style={{ background: "linear-gradient(180deg, hsl(142,70%,55%), hsl(142,70%,35%))" }} />
            <h2 className="text-2xl font-display font-bold flex items-center gap-3">
              <span className="text-3xl animate-float" style={{ animationDelay: "0.5s" }}>🎁</span>
              <span className="gradient-text-primary">Sawer Hadiah</span>
              <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-bold"
                style={{ background: "rgba(50,200,80,0.12)", color: "hsl(142,70%,55%)", border: "1px solid rgba(50,200,80,0.25)" }}>
                {displayBarang.length} item
              </span>
            </h2>
          </div>
          {displayBarang.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {displayBarang.map((item, idx) => (
                <GiftCard
                  key={`barang-${item.name}-${idx}`}
                  amount={item.price}
                  name={item.name}
                  icon={item.icon}
                  delay={Math.min(idx * 0.04, 0.4)}
                  onClick={() => handleGiftClick(item.price, item.name, item.icon)}
                />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-10 glass-panel rounded-2xl">Tidak ada yang sesuai pencarian.</p>
          )}
        </div>

      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-md">
        <button
          onClick={() => { playClick(); onNavigateToGame(); window.scrollTo(0, 0); }}
          onMouseEnter={playHover}
          className="w-full rounded-full py-4 px-6 flex items-center justify-center gap-3 group transition-all duration-300 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, hsl(45,95%,28%) 0%, hsl(45,95%,45%) 50%, hsl(45,95%,28%) 100%)",
            border: "2px solid rgba(200,160,10,0.6)",
            boxShadow: "0 0 50px rgba(200,160,10,0.3), 0 8px 20px rgba(0,0,0,0.5)"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
          <span className="text-2xl group-hover:rotate-[20deg] transition-transform duration-300">🎰</span>
          <span className="text-lg font-black font-display gradient-text-gold uppercase tracking-wider drop-shadow-lg">
            🎡 Spin Sawer! 🎰
          </span>
          <span className="text-2xl group-hover:rotate-[-20deg] transition-transform duration-300">🎡</span>
        </button>
      </div>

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
