import { useState } from "react";
import dragonIcon from "@/assets/dragon-icon.png";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Shield, Coins, BarChart3, Ticket, Gamepad2,
  Gift, Bot, MessageSquare, Store, Settings, ChevronLeft, ChevronRight,
  Music, PawPrint, Heart, Trophy, Bell, LogOut, Server
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Panoramica", path: "/dashboard" },
  { icon: Shield, label: "Moderazione", path: "/dashboard/moderation" },
  { icon: Coins, label: "Economy", path: "/dashboard/economy" },
  { icon: BarChart3, label: "Leveling", path: "/dashboard/leveling" },
  { icon: Ticket, label: "Tickets", path: "/dashboard/tickets" },
  { icon: Gamepad2, label: "Fun & Games", path: "/dashboard/fun" },
  { icon: Music, label: "Musica", path: "/dashboard/music" },
  { icon: Gift, label: "Giveaways", path: "/dashboard/giveaways" },
  { icon: Bot, label: "AutoMod", path: "/dashboard/automod" },
  { icon: MessageSquare, label: "Logs", path: "/dashboard/logs" },
  { icon: Store, label: "Shop", path: "/dashboard/shop" },
  { icon: PawPrint, label: "Pets", path: "/dashboard/pets" },
  { icon: Heart, label: "Marriage", path: "/dashboard/marriage" },
  { icon: Trophy, label: "Achievements", path: "/dashboard/achievements" },
  { icon: Bell, label: "Benvenuto", path: "/dashboard/welcome" },
  { icon: Settings, label: "Impostazioni", path: "/dashboard/settings" },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 bottom-0 z-40 border-r border-border bg-card flex flex-col"
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-border gap-3">
          <img src={dragonIcon} alt="Toothless" className="w-9 h-9 rounded-lg shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-bold gradient-text whitespace-nowrap"
              >
                Toothless
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Server selector */}
        <div className="p-3 border-b border-border">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50 cursor-pointer hover:bg-secondary transition-colors">
            <Server className="w-5 h-5 text-primary shrink-0" />
            {!collapsed && <span className="text-sm truncate">Il Mio Server</span>}
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  active
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                <item.icon className={`w-5 h-5 shrink-0 ${active ? "text-primary" : ""}`} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-border space-y-2">
          {!collapsed && (
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">A</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Admin</p>
                <p className="text-xs text-muted-foreground truncate">admin#0001</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary/50 transition-colors"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <><ChevronLeft className="w-4 h-4" /><span>Comprimi</span></>}
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <main
        className="flex-1 transition-all duration-200"
        style={{ marginLeft: collapsed ? 72 : 260 }}
      >
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
