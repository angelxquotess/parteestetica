import { Link } from "react-router-dom";
import dragonIcon from "@/assets/dragon-icon.png";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <img src={dragonIcon} alt="Toothless" className="w-8 h-8 rounded-lg" />
          <span className="font-bold gradient-text">Toothless Bot</span>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Funzionalità</a>
          <a href="#commands" className="hover:text-foreground transition-colors">Comandi</a>
          <Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 Toothless. Tutti i diritti riservati.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
