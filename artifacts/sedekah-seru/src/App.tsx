import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Home } from "@/pages/Home";
import { GamePage } from "@/pages/GamePage";
import { setMuted, isMutedState } from "@/utils/audio";

const queryClient = new QueryClient();

function MuteButton() {
  const [muted, setMutedState] = useState(false);

  const toggle = () => {
    const next = !muted;
    setMutedState(next);
    setMuted(next);
  };

  return (
    <button
      onClick={toggle}
      className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
      style={{
        background: "rgba(5,25,12,0.8)",
        border: "1px solid rgba(50,200,80,0.3)",
        boxShadow: "0 0 15px rgba(50,200,80,0.15)"
      }}
      title={muted ? "Unmute" : "Mute"}
    >
      <span className="text-base">{muted ? "🔇" : "🔊"}</span>
    </button>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "game">("home");

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="relative min-h-screen bg-background text-foreground font-sans">
          <ParticleBackground />
          <MuteButton />

          <nav className="fixed top-0 left-0 right-0 z-40 px-4 py-3 flex items-center justify-center gap-3">
            <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-2">
              <button
                onClick={() => { setCurrentPage("home"); window.scrollTo(0,0); }}
                className="px-4 py-1.5 rounded-full text-sm font-bold transition-all"
                style={currentPage === "home" ? {
                  background: "linear-gradient(135deg, hsl(142,70%,30%) 0%, hsl(142,70%,45%) 100%)",
                  color: "#0a2010",
                  boxShadow: "0 0 12px hsla(142,70%,45%,0.4)"
                } : { color: "hsl(142,20%,60%)" }}
              >
                🏠 Beranda
              </button>
              <button
                onClick={() => { setCurrentPage("game"); window.scrollTo(0,0); }}
                className="px-4 py-1.5 rounded-full text-sm font-bold transition-all"
                style={currentPage === "game" ? {
                  background: "linear-gradient(135deg, hsl(45,95%,40%) 0%, hsl(45,95%,55%) 100%)",
                  color: "#0a2010",
                  boxShadow: "0 0 12px hsla(45,95%,52%,0.4)"
                } : { color: "hsl(45,50%,60%)" }}
              >
                🎰 Game Sedekah
              </button>
            </div>
          </nav>

          <main className="relative z-10 w-full min-h-screen">
            {currentPage === "home" ? (
              <Home onNavigateToGame={() => { setCurrentPage("game"); window.scrollTo(0,0); }} />
            ) : (
              <GamePage onNavigateHome={() => { setCurrentPage("home"); window.scrollTo(0,0); }} />
            )}
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
