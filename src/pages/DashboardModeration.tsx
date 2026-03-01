import { motion } from "framer-motion";
import { Shield, AlertTriangle, Ban, Volume2, Trash2, Eye } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const recentActions = [
  { action: "Ban", user: "Spammer#1234", moderator: "Admin#0001", reason: "Spam ripetuto", time: "5 min fa" },
  { action: "Warn", user: "Toxic#5678", moderator: "Mod#0002", reason: "Linguaggio inappropriato", time: "1h fa" },
  { action: "Mute", user: "Flood#9012", moderator: "Admin#0001", reason: "Flood in chat", time: "2h fa" },
  { action: "Kick", user: "Troll#3456", moderator: "Mod#0003", reason: "Comportamento troll", time: "5h fa" },
  { action: "Clear", user: "-", moderator: "Admin#0001", reason: "50 messaggi eliminati in #general", time: "1g fa" },
];

const DashboardModeration = () => {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-8">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            Moderazione
          </motion.h1>
          <p className="text-muted-foreground mt-1">Gestisci la moderazione del tuo server</p>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[
            { icon: Ban, label: "Ban totali", value: "127" },
            { icon: AlertTriangle, label: "Warn attivi", value: "34" },
            { icon: Volume2, label: "Mute attivi", value: "8" },
            { icon: Trash2, label: "Msg eliminati oggi", value: "412" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
              <s.icon className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Settings */}
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-4">Impostazioni AutoMod</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: "Anti-Spam", desc: "Blocca messaggi ripetuti", enabled: true },
              { name: "Anti-Link", desc: "Blocca link esterni", enabled: true },
              { name: "Blacklist Parole", desc: "Filtra parole vietate", enabled: true },
              { name: "Max Menzioni", desc: "Limite 5 menzioni per messaggio", enabled: false },
            ].map((setting) => (
              <div key={setting.name} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                <div>
                  <div className="font-medium text-sm">{setting.name}</div>
                  <div className="text-xs text-muted-foreground">{setting.desc}</div>
                </div>
                <div className={`w-10 h-5 rounded-full flex items-center ${setting.enabled ? "bg-primary/20 justify-end" : "bg-secondary justify-start"} px-0.5 cursor-pointer`}>
                  <div className={`w-4 h-4 rounded-full ${setting.enabled ? "bg-primary" : "bg-muted-foreground/30"}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent actions */}
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-primary" />
            Azioni Recenti
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-left py-3 px-2">Azione</th>
                  <th className="text-left py-3 px-2">Utente</th>
                  <th className="text-left py-3 px-2">Moderatore</th>
                  <th className="text-left py-3 px-2">Motivo</th>
                  <th className="text-left py-3 px-2">Quando</th>
                </tr>
              </thead>
              <tbody>
                {recentActions.map((a, i) => (
                  <tr key={i} className="border-b border-border/30">
                    <td className="py-3 px-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        a.action === "Ban" ? "bg-destructive/20 text-destructive" :
                        a.action === "Warn" ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-primary/10 text-primary"
                      }`}>{a.action}</span>
                    </td>
                    <td className="py-3 px-2 font-mono">{a.user}</td>
                    <td className="py-3 px-2">{a.moderator}</td>
                    <td className="py-3 px-2 text-muted-foreground">{a.reason}</td>
                    <td className="py-3 px-2 text-muted-foreground">{a.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardModeration;
