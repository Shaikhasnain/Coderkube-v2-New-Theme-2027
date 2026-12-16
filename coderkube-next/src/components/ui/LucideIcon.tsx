import type { ComponentType } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  Copy,
  Cpu,
  Globe,
  Heart,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Linkedin,
  Mail,
  Menu,
  PenTool,
  Phone,
  Plus,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";
import type { LucideIconName } from "@/types/site";

interface IconProps {
  name: LucideIconName;
  className?: string;
  size?: number;
  strokeWidth?: number;
  "aria-hidden"?: boolean;
}

const ICON_MAP: Record<
  LucideIconName,
  ComponentType<{ className?: string; size?: number; strokeWidth?: number }>
> = {
  "arrow-right": ArrowRight,
  "arrow-left": ArrowLeft,
  "arrow-down": ArrowDown,
  "arrow-up": ArrowUp,
  "arrow-up-right": ArrowUpRight,
  "chevron-down": ChevronDown,
  calendar: Calendar,
  mail: Mail,
  phone: Phone,
  cpu: Cpu,
  linkedin: Linkedin,
  menu: Menu,
  x: X,
  star: Star,
  plus: Plus,
  check: Check,
  copy: Copy,
  award: Award,
  globe: Globe,
  server: Server,
  "code-2": Code2,
  smartphone: Smartphone,
  "layout-grid": LayoutGrid,
  "layout-template": LayoutTemplate,
  "shopping-bag": ShoppingBag,
  "pen-tool": PenTool,
  briefcase: Briefcase,
  layers: Layers,
  compass: Compass,
  "shield-check": ShieldCheck,
  rocket: Rocket,
  users: Users,
  sparkles: Sparkles,
  clock: Clock,
  heart: Heart,
  "trending-up": TrendingUp,
  wallet: Wallet,
};

export function LucideIcon({
  name,
  className,
  size,
  strokeWidth = 1.65,
  "aria-hidden": ariaHidden = true,
}: IconProps) {
  const Icon = ICON_MAP[name];
  return (
    <Icon
      className={className}
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden={ariaHidden}
    />
  );
}
