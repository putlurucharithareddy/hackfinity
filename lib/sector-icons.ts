import {
  Bot,
  Brain,
  Building2,
  ChartLine,
  Cloud,
  Cog,
  Database,
  GraduationCap,
  HeartPulse,
  MessageSquare,
  Radio,
  ScanEye,
  Shield,
  Sparkles,
  Sprout,
  TriangleAlert,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

const SECTOR_ICONS: Record<string, LucideIcon> = {
  brain: Brain,
  'line-chart': ChartLine,
  sparkles: Sparkles,
  bot: Bot,
  shield: Shield,
  'scan-eye': ScanEye,
  'message-square': MessageSquare,
  radio: Radio,
  cog: Cog,
  wallet: Wallet,
  'heart-pulse': HeartPulse,
  sprout: Sprout,
  'graduation-cap': GraduationCap,
  building: Building2,
  database: Database,
  cloud: Cloud,
  'triangle-alert': TriangleAlert,
}

export function getSectorIcon(iconName: string): LucideIcon {
  return SECTOR_ICONS[iconName] ?? Sparkles
}
