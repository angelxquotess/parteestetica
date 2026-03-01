import { motion } from "framer-motion";
import { BarChart3, Star, Award, Users } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const topUsers = [
  { rank: 1, user: "XPKing#0001", level: 42, xp: "125,400", progress: 78 },
  { rank: 2, user: "Chatter#1234", level: 38, xp: "98,200", progress: 45 },
  { rank: 3, user: "Active#5678", level: 35, xp: "87,600", progress: 92 },
  { rank: 4, user: "Daily#9012", level: 31, xp: "72,300", progress: 33 },
  { rank: 5, user: "Social#3456", level: 28, xp: "61,800", progress: 67 },
];

const DashboardLeveling = () => {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-8">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-blue-400" />
            Leveling System
          </motion.h1>
          <p className="text-muted-foreground mt-1">Configura il sistema di livelli e XP</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Star, label: "XP per messaggio", value: "15-25" },
            { icon: Award, label: "Ruoli livello", value: "5 ruoli" },
            { icon: Users, label: "Utenti attivi", value: "3,847" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
              <s.icon className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Level role rewards */}
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-4">Ruoli per Livello</h3>
          <div className="space-y-3">
            {[
              { level: 10, role: "Membro Attivo", color: "bg-green-500" },
              { level: 20, role: "Veterano", color: "bg-blue-500" },
              { level: 30, role: "Esperto", color: "bg-purple-500" },
              { level: 40, role: "Leggenda", color: "bg-yellow-500" },
              { level: 50, role: "Drago", color: "bg-red-500" },
            ].map((r) => (
              <div key={r.level} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20">
                <span className="font-mono text-sm text-muted-foreground">Lvl {r.level}</span>
                <div className={`w-3 h-3 rounded-full ${r.color}`} />
                <span className="font-medium text-sm">{r.role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-4">📊 Classifica Livelli</h3>
          <div className="space-y-3">
            {topUsers.map((u) => (
              <div key={u.rank} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20">
                <span className={`text-lg font-bold w-8 ${u.rank <= 3 ? "gradient-text" : "text-muted-foreground"}`}>#{u.rank}</span>
                <span className="flex-1 font-mono text-sm">{u.user}</span>
                <span className="text-sm font-medium">Lvl {u.level}</span>
                <div className="w-24 h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full gradient-primary" style={{ width: `${u.progress}%` }} />
                </div>
                <span className="text-xs text-muted-foreground w-20 text-right">{u.xp} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardLeveling;
