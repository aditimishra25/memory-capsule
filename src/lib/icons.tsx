import {
  MapPin,
  MessageCircle,
  Music,
  Scale,
  Smile,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Scale,
  Smile,
  MessageCircle,
  MapPin,
  Sparkles,
  Music,
};

export function getHighlightIcon(name: string): LucideIcon {
  return iconMap[name] ?? Sparkles;
}