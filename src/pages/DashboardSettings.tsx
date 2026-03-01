import { motion } from "framer-motion";
import { Settings, Bell, Hash, Palette } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const DashboardSettings = () => {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-8">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold flex items-center gap-3">
            <Settings className="w-8 h-8 text-primary" />
            Impostazioni
          </motion.h1>
          <p className="text-muted-foreground mt-1">Configura le impostazioni generali del bot</p>
        </div>

        <div className="space-y-6">
          {/* General */}
          <div className="glass rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" /> Generali
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Prefisso Bot</label>
                <input defaultValue="/" className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Lingua</label>
                <select className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                  <option>🇮🇹 Italiano</option>
                  <option>🇬🇧 English</option>
                  <option>🇪🇸 Español</option>
                </select>
              </div>
            </div>
          </div>

          {/* Welcome */}
          <div className="glass rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" /> Messaggi di Benvenuto
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                <div>
                  <div className="font-medium text-sm">Messaggio di benvenuto</div>
                  <div className="text-xs text-muted-foreground">Invia un messaggio quando un utente entra</div>
                </div>
                <div className="w-10 h-5 rounded-full flex items-center bg-primary/20 justify-end px-0.5 cursor-pointer">
                  <div className="w-4 h-4 rounded-full bg-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Canale di benvenuto</label>
                <select className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                  <option># benvenuto</option>
                  <option># generale</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Messaggio personalizzato</label>
                <textarea
                  defaultValue="Benvenuto {user} nel server {server}! 🎉 Sei il membro #{count}!"
                  className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary h-24 resize-none"
                />
                <p className="text-xs text-muted-foreground">Variabili: {"{user}"}, {"{server}"}, {"{count}"}</p>
              </div>
            </div>
          </div>

          {/* Logs */}
          <div className="glass rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Hash className="w-5 h-5 text-primary" /> Canali Log
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Log Moderazione", channel: "# mod-logs" },
                { label: "Log Messaggi", channel: "# msg-logs" },
                { label: "Log Join/Leave", channel: "# join-logs" },
                { label: "Log Vocali", channel: "# voice-logs" },
              ].map((log) => (
                <div key={log.label} className="space-y-2">
                  <label className="text-sm font-medium">{log.label}</label>
                  <select className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                    <option>{log.channel}</option>
                  </select>
                </div>
              ))}
            </div>
          </div>

          <button className="px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm">
            Salva Tutte le Modifiche
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardSettings;
