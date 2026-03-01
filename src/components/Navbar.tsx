import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import dragonIcon from "@/assets/dragon-icon.png";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="flex items-center gap-3">
          <img src={dragonIcon} alt="Toothless" className="w-9 h-9 rounded-lg" />
          <span className="text-xl font-bold gradient-text">Toothless</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Funzionalità
          </a>
          <a href="#commands" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Comandi
          </a>
          <a href="#stats" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Statistiche
          </a>
          <Link
            to="/dashboard"
            className="px-5 py-2 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
