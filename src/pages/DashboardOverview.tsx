import { motion } from "framer-motion";
import {
  Users, MessageSquare, Shield, BarChart3, Activity, TrendingUp,
  Zap, Server
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const statCards = [
  { label: "Membri", value: "12,458", icon: Users, change: "+124 oggi" },
  { label: "Messaggi Oggi", value: "3,847", icon: MessageSquare, change: "+15% vs ieri" },
  { label: "Azioni Mod", value: "28", icon: Shield, change: "Questa settimana" },
  { label: "Livello Medio", value: "14.2", icon: BarChart3, change: "+0.3 questa sett." },
];

const recentActions = [
  { type: "warn", user: "User#1234", action: "Avvertimento per spam", time: "2 min fa" },
  { type: "level", user: "Gamer#5678", action: "Ha raggiunto il livello 25!", time: "5 min fa" },
  { type: "ticket", user: "Help#9012", action: "Nuovo ticket aperto", time: "12 min fa" },
  { type: "join", user: "NewUser#3456", action: "Si è unito al server", time: "18 min fa" },
  { type: "economy", user: "Rich#7890", action: "Ha guadagnato 5,000 coins", time: "25 min fa" },
  { type: "giveaway", user: "Lucky#2345", action: "Ha vinto un giveaway", time: "1 ora fa" },
];

const modules = [
  { name: "Moderazione", enabled: true },
  { name: "Economy", enabled: true },
  { name: "Leveling", enabled: true },
  { name: "Tickets", enabled: false },
  { name: "AutoMod", enabled: true },
  { name: "Musica", enabled: false },
  { name: "Giveaways", enabled: true },
  { name: "Logs", enabled: true },
];

const DashboardOverview = () => {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-8">
        {/* Header */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold"
          >
            Dashboard <span className="gradient-text">Il Mio Server</span>
          </motion.h1>
          <p className="text-muted-foreground mt-1">Panoramica del tuo server Discord</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-5"
            >
              <div className="flex justify-between items-start mb-3">
                <stat.icon className="w-5 h-5 text-primary" />
                <TrendingUp className="w-4 h-4 text-primary/60" />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.change}</div>
              <div className="text-sm text-muted-foreground mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2 glass rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Attività Recente
            </h3>
            <div className="space-y-3">
              {recentActions.map((action, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 border-b border-border/50 last:border-0">
                  <div>
                    <span className="font-medium text-sm">{action.user}</span>
                    <span className="text-muted-foreground text-sm ml-2">{action.action}</span>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{action.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Modules Status */}
          <div className="glass rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Moduli Attivi
            </h3>
            <div className="space-y-3">
              {modules.map((mod) => (
                <div key={mod.name} className="flex items-center justify-between py-2">
                  <span className="text-sm">{mod.name}</span>
                  <div className={`w-10 h-5 rounded-full flex items-center ${mod.enabled ? "bg-primary/20 justify-end" : "bg-secondary justify-start"} px-0.5 cursor-pointer transition-colors`}>
                    <div className={`w-4 h-4 rounded-full ${mod.enabled ? "bg-primary" : "bg-muted-foreground/30"} transition-colors`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Server Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-xl p-6"
        >
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Server className="w-5 h-5 text-primary" />
            Informazioni Server
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div><div className="text-xs text-muted-foreground">Creato</div><div className="font-medium">15 Gen 2024</div></div>
            <div><div className="text-xs text-muted-foreground">Owner</div><div className="font-medium">Admin#0001</div></div>
            <div><div className="text-xs text-muted-foreground">Canali</div><div className="font-medium">45 canali</div></div>
            <div><div className="text-xs text-muted-foreground">Ruoli</div><div className="font-medium">23 ruoli</div></div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardOverview;
