import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { LucideIcon } from "lucide-react";

interface GenericModulePageProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconColor?: string;
  children?: React.ReactNode;
}

const GenericModulePage = ({ title, description, icon: Icon, iconColor = "text-primary", children }: GenericModulePageProps) => {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-8">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold flex items-center gap-3">
            <Icon className={`w-8 h-8 ${iconColor}`} />
            {title}
          </motion.h1>
          <p className="text-muted-foreground mt-1">{description}</p>
        </div>
        {children || (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-12 text-center">
            <Icon className={`w-16 h-16 ${iconColor} mx-auto mb-4 opacity-30`} />
            <h3 className="text-xl font-semibold mb-2">Modulo {title}</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Configura questo modulo dalla dashboard. Connetti il bot al tuo server per iniziare a personalizzare le impostazioni.
            </p>
            <button className="mt-6 px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm">
              Attiva Modulo
            </button>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default GenericModulePage;
