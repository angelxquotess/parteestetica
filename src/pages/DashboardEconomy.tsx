import { motion } from "framer-motion";
import { Coins, TrendingUp, Wallet, ArrowUpDown } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const leaderboard = [
  { rank: 1, user: "RichKing#0001", balance: "1,250,000", bank: "500,000" },
  { rank: 2, user: "Grinder#1234", balance: "890,000", bank: "300,000" },
  { rank: 3, user: "Worker#5678", balance: "654,000", bank: "200,000" },
  { rank: 4, user: "Lucky#9012", balance: "432,000", bank: "150,000" },
  { rank: 5, user: "Trader#3456", balance: "321,000", bank: "100,000" },
];

const DashboardEconomy = () => {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-8">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold flex items-center gap-3">
            <Coins className="w-8 h-8 text-yellow-400" />
            Economy System
          </motion.h1>
          <p className="text-muted-foreground mt-1">Gestisci l'economia del tuo server</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Wallet, label: "Monete in circolazione", value: "12.5M" },
            { icon: TrendingUp, label: "Transazioni oggi", value: "847" },
            { icon: ArrowUpDown, label: "Daily bonus", value: "1,000 🪙" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
              <s.icon className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Economy settings */}
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-4">Impostazioni Economy</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "Bonus Giornaliero", value: "1,000", unit: "coins" },
              { label: "Paga Lavoro (min)", value: "200", unit: "coins" },
              { label: "Paga Lavoro (max)", value: "800", unit: "coins" },
              { label: "Cooldown Lavoro", value: "30", unit: "minuti" },
            ].map((setting) => (
              <div key={setting.label} className="space-y-2">
                <label className="text-sm font-medium">{setting.label}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    defaultValue={setting.value}
                    className="flex-1 bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <span className="flex items-center text-xs text-muted-foreground">{setting.unit}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm">
            Salva Modifiche
          </button>
        </div>

        {/* Leaderboard */}
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-4">🏆 Classifica Ricchezza</h3>
          <div className="space-y-2">
            {leaderboard.map((entry) => (
              <div key={entry.rank} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20">
                <span className={`text-lg font-bold w-8 ${entry.rank <= 3 ? "gradient-text" : "text-muted-foreground"}`}>#{entry.rank}</span>
                <span className="flex-1 font-mono text-sm">{entry.user}</span>
                <span className="text-sm font-medium">💰 {entry.balance}</span>
                <span className="text-sm text-muted-foreground">🏦 {entry.bank}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardEconomy;
