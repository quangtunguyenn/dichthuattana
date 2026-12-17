import {
  Award,
  Briefcase,
  Building2,
  CalendarRange,
  FileCheck2,
  Heart,
  Languages,
  Plane,
  ShieldCheck,
  Stamp,
  Clock,
  Users,
  Wallet,
  Zap,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/types";

const icons: Record<IconName, React.ComponentType<LucideProps>> = {
  plane: Plane,
  briefcase: Briefcase,
  users: Users,
  heart: Heart,
  calendar: CalendarRange,
  zap: Zap,
  languages: Languages,
  stamp: Stamp,
  "file-check": FileCheck2,
  wallet: Wallet,
  shield: ShieldCheck,
  clock: Clock,
  award: Award,
  building: Building2,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp aria-hidden strokeWidth={1.8} {...props} />;
}
