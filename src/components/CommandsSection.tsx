import { motion } from "framer-motion";

const commands = [
  { cat: "🛡️ Moderazione", cmds: ["/kick", "/ban", "/mute", "/warn", "/clear", "/unban", "/unmute", "/warnings"] },
  { cat: "💰 Economy", cmds: ["/balance", "/daily", "/work", "/pay", "/deposit", "/withdraw", "/leaderboard"] },
  { cat: "📊 Leveling", cmds: ["/rank", "/levels", "/setlevel", "/resetxp"] },
  { cat: "🎮 Fun", cmds: ["/meme", "/joke", "/8ball", "/coinflip", "/rps", "/slots", "/trivia", "/dice"] },
  { cat: "🎰 Casino", cmds: ["/blackjack", "/roulette", "/slots"] },
  { cat: "🎫 Utility", cmds: ["/userinfo", "/serverinfo", "/avatar", "/ping", "/help", "/botinfo"] },
  { cat: "🛒 Shop", cmds: ["/shop", "/buy", "/inventory", "/additem", "/removeitem"] },
  { cat: "🎁 Extra", cmds: ["/giveaway", "/suggest", "/poll", "/remind", "/afk", "/marry", "/adopt", "/setupauto"] },
];

const CommandsSection = () => {
  return (
    <section id="commands" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">80+</span> Comandi
          </h2>
          <p className="text-muted-foreground text-lg">Slash commands per ogni esigenza.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {commands.map((group, i) => (
            <motion.div
              key={group.cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-5"
            >
              <h3 className="font-semibold text-foreground mb-3 text-lg">{group.cat}</h3>
              <div className="flex flex-wrap gap-2">
                {group.cmds.map((cmd) => (
                  <span key={cmd} className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-mono">
                    {cmd}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommandsSection;
