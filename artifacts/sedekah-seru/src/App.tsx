import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Home } from "@/pages/Home";
import { GamePage } from "@/pages/GamePage";

const queryClient = new QueryClient();

// Main App Container handling state-based navigation as requested
function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "game">("home");

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30 font-sans">
          {/* Global Animated Background */}
          <ParticleBackground />

          {/* Navigation Container */}
          <main className="relative z-10 w-full min-h-screen">
            {currentPage === "home" ? (
              <Home onNavigateToGame={() => window.scrollTo(0,0) || setCurrentPage("game")} />
            ) : (
              <GamePage onNavigateHome={() => window.scrollTo(0,0) || setCurrentPage("home")} />
            )}
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
