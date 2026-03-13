import { useState, useEffect, useRef } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Home } from "@/pages/Home";
import { GamePage } from "@/pages/GamePage";
import { setMuted, isMutedState, startBgMusic } from "@/utils/audio";

const queryClient = new QueryClient();

function MuteButton() {
  const [muted, setMutedState] = useState(false);
  const musicStarted = useRef(false);

  useEffect(() => {
    const startMusic = () => {
      if (musicStarted.current) return;
      musicStarted.current = true;
      if (!isMutedState()) startBgMusic();
      document.removeEventListener("click", startMusic);
      document.removeEventListener("touchstart", startMusic);
      document.removeEventListener("keydown", startMusic);
    };
    document.addEventListener("click", startMusic);
    document.addEventListener("touchstart", startMusic);
    document.addEventListener("keydown", startMusic);
    return () => {
      document.removeEventListener("click", startMusic);
      document.removeEventListener("touchstart", startMusic);
      document.removeEventListener("keydown", startMusic);
    };
  }, []);

  const toggle = () => {
    const next = !muted;
    setMutedState(next);
    setMuted(next);
  };

  return (
    <button
      onClick={toggle}
      className="fixed top-4 right-4 z-50 w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
      style={{
        background: muted ? "rgba(30,10,5,0.9)" : "rgba(5,25,12,0.9)",
        border: muted ? "1px solid rgba(200,80,50,0.4)" : "1px solid rgba(50,200,80,0.4)",
        boxShadow: muted ? "0 0 15px rgba(200,80,50,0.2)" : "0 0 15px rgba(50,200,80,0.25)"
      }}
      title={muted ? "Nyalakan Musik" : "Matikan Musik"}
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
            <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-2"
              style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.3), 0 0 30px rgba(50,200,80,0.08)" }}>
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
                🎰 Game Sawer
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
