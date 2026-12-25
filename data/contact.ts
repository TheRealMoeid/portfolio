import { ContactLink } from "@/types";
import { socialLinks } from "@/data/site";

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: socialLinks.email,
    icon: "Mail",
    variant: "primary",
  },
  {
    label: "Telegram",
    href: socialLinks.telegram,
    icon: "Send",
    variant: "secondary",
  },
  {
    label: "WhatsApp",
    href: socialLinks.whatsapp,
    icon: "MessageCircle",
    variant: "secondary",
  },
];
