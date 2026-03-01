import { motion } from "framer-motion";
import {
  Shield, Coins, BarChart3, Ticket, Music, Gamepad2,
  Gift, Bot, MessageSquare, Heart, Store, Trophy,
  Bell, Cake, Mic, Lightbulb, Vote, PawPrint, Hash, Zap
} from "lucide-react";

const features = [
  { icon: Shield, name: "Moderazione", desc: "Kick, ban, mute, warn, clear e automod completo", color: "text-red-400" },
  { icon: Coins, name: "Economy", desc: "Sistema economico con banca, lavoro e pagamenti", color: "text-yellow-400" },
  { icon: BarChart3, name: "Leveling", desc: "XP automatici, rank, classifiche e ruoli livello", color: "text-blue-400" },
  { icon: Ticket, name: "Tickets", desc: "Sistema ticket con pulsanti e canali dedicati", color: "text-purple-400" },
  { icon: Gamepad2, name: "Fun & Games", desc: "Meme, quiz, slots, blackjack, roulette e altro", color: "text-pink-400" },
  { icon: Music, name: "Musica", desc: "Play, pause, queue e controlli musicali completi", color: "text-emerald-400" },
  { icon: Gift, name: "Giveaways", desc: "Crea e gestisci giveaway con selezione vincitori", color: "text-orange-400" },
  { icon: Bot, name: "AutoMod", desc: "Anti-spam, anti-link, blacklist e protezione server", color: "text-cyan-400" },
  { icon: MessageSquare, name: "Logs", desc: "Log completi di messaggi, ban, join e modifiche", color: "text-indigo-400" },
  { icon: PawPrint, name: "Pets", desc: "Adotta, nutri e fai crescere il tuo pet virtuale", color: "text-amber-400" },
  { icon: Heart, name: "Marriage", desc: "Sistema matrimoni con proposte e divorzi", color: "text-rose-400" },
  { icon: Store, name: "Shop", desc: "Negozio con oggetti acquistabili e inventario", color: "text-teal-400" },
  { icon: Trophy, name: "Achievements", desc: "Sistema achievement con sblocchi automatici", color: "text-yellow-300" },
  { icon: Bell, name: "Reminders", desc: "Imposta promemoria con notifiche automatiche", color: "text-sky-400" },
  { icon: Cake, name: "Compleanni", desc: "Annunci automatici e bonus di compleanno", color: "text-pink-300" },
  { icon: Mic, name: "Temp Voice", desc: "Canali vocali temporanei auto-gestiti", color: "text-violet-400" },
  { icon: Lightbulb, name: "Suggerimenti", desc: "Sistema suggerimenti con stati e votazioni", color: "text-lime-400" },
  { icon: Vote, name: "Sondaggi", desc: "Crea sondaggi interattivi con risultati live", color: "text-fuchsia-400" },
  { icon: Hash, name: "Counting", desc: "Gioco del conteggio con milestone e premi", color: "text-green-300" },
  { icon: Zap, name: "Setup Auto", desc: "Configura tutto il server con un solo comando", color: "text-primary" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">20+ Moduli</span> Integrati
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Tutto ciò di cui hai bisogno per gestire il tuo server Discord, in un unico bot potente.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {features.map((f) => (
            <motion.div
              key={f.name}
              variants={item}
              className="glass rounded-xl p-5 hover:bg-secondary/50 transition-all group cursor-default"
            >
              <f.icon className={`w-8 h-8 mb-3 ${f.color} group-hover:scale-110 transition-transform`} />
              <h3 className="font-semibold text-foreground mb-1">{f.name}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
