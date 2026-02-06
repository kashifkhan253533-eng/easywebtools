import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FileText, 
  ShieldCheck, 
  ImageIcon, 
  Activity, 
  Calculator, 
  ArrowRight 
} from "lucide-react";
import { Tool } from "@/lib";
import { IMAGES } from "@/assets/images";
import { cn } from "@/lib/utils";

interface ToolCardProps {
  tool: Tool;
  featured?: boolean;
}

const iconMap = {
  FileText: FileText,
  ShieldCheck: ShieldCheck,
  ImageIcon: ImageIcon,
  Activity: Activity,
  Calculator: Calculator,
};

const imageMap: Record<string, string> = {
  'loan-calculator': IMAGES.CALCULATOR_ICON_1,
  'password-generator': IMAGES.SECURITY_ICON_2,
  'image-converter': IMAGES.CONVERTER_ICON_1,
};

export function ToolCard({ tool, featured = false }: ToolCardProps) {
  const IconComponent = iconMap[tool.iconName as keyof typeof iconMap] || Calculator;
  const featuredImage = imageMap[tool.id];

  return (
    <Link to={tool.path} className="block group">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          "relative h-full overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-xl",
          featured ? "p-0" : "p-6"
        )}
      >
        {featured && featuredImage && (
          <div className="relative h-48 w-full overflow-hidden">
            <img
              src={featuredImage}
              alt={tool.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="inline-flex items-center rounded-full bg-primary/90 px-2.5 py-0.5 text-xs font-medium text-primary-foreground backdrop-blur-sm">
                {tool.category}
              </span>
            </div>
          </div>
        )}

        <div className={cn("flex flex-col", featured ? "p-6" : "")}>
          {!featured && (
            <div className="mb-4 flex items-center justify-between">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <IconComponent size={24} />
              </div>
              <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                {tool.category}
              </span>
            </div>
          )}

          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                {tool.name}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {tool.description}
              </p>
            </div>
            {featured && (
              <div className="ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <IconComponent size={20} />
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center text-sm font-semibold text-primary">
            <span>Open Tool</span>
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Decorative background element for non-featured cards */}
        {!featured && (
          <div className="absolute -right-4 -bottom-4 h-24 w-24 opacity-[0.03] transition-opacity group-hover:opacity-[0.07]">
            <IconComponent size={96} />
          </div>
        )}
      </motion.div>
    </Link>
  );
}
