import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DashboardOverview from "./pages/DashboardOverview";
import DashboardModeration from "./pages/DashboardModeration";
import DashboardEconomy from "./pages/DashboardEconomy";
import DashboardLeveling from "./pages/DashboardLeveling";
import DashboardTickets from "./pages/DashboardTickets";
import DashboardFun from "./pages/DashboardFun";
import DashboardMusic from "./pages/DashboardMusic";
import DashboardGiveaways from "./pages/DashboardGiveaways";
import DashboardAutomod from "./pages/DashboardAutomod";
import DashboardLogs from "./pages/DashboardLogs";
import DashboardShop from "./pages/DashboardShop";
import DashboardPets from "./pages/DashboardPets";
import DashboardMarriage from "./pages/DashboardMarriage";
import DashboardAchievements from "./pages/DashboardAchievements";
import DashboardWelcome from "./pages/DashboardWelcome";
import DashboardSettings from "./pages/DashboardSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<DashboardOverview />} />
          <Route path="/dashboard/moderation" element={<DashboardModeration />} />
          <Route path="/dashboard/economy" element={<DashboardEconomy />} />
          <Route path="/dashboard/leveling" element={<DashboardLeveling />} />
          <Route path="/dashboard/tickets" element={<DashboardTickets />} />
          <Route path="/dashboard/fun" element={<DashboardFun />} />
          <Route path="/dashboard/music" element={<DashboardMusic />} />
          <Route path="/dashboard/giveaways" element={<DashboardGiveaways />} />
          <Route path="/dashboard/automod" element={<DashboardAutomod />} />
          <Route path="/dashboard/logs" element={<DashboardLogs />} />
          <Route path="/dashboard/shop" element={<DashboardShop />} />
          <Route path="/dashboard/pets" element={<DashboardPets />} />
          <Route path="/dashboard/marriage" element={<DashboardMarriage />} />
          <Route path="/dashboard/achievements" element={<DashboardAchievements />} />
          <Route path="/dashboard/welcome" element={<DashboardWelcome />} />
          <Route path="/dashboard/settings" element={<DashboardSettings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
