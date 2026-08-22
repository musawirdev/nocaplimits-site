import { FaTelegram, FaXTwitter, FaEnvelope, FaGithub } from "react-icons/fa6";

export const NAV_ITEMS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Setup", href: "#setup" },
  { label: "Contact", href: "#contact" },
] as const;

export const LINKS = {
  signup: "https://api.nocaplimits.com/signup",
  dashboard: "https://api.nocaplimits.com/dashboard",
  apiDoc: "https://api.nocaplimits.com",
} as const;

export const SOCIAL_LINKS = [
  { href: "https://t.me/nocaplimits", icon: FaTelegram, label: "Telegram" },
  { href: "https://x.com/nocaplimits", icon: FaXTwitter, label: "X" },
  { href: "mailto:support@nocaplimits.com", icon: FaEnvelope, label: "Email" },
  { href: "https://github.com", icon: FaGithub, label: "GitHub" },
] as const;