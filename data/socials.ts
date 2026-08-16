import { Instagram, PenTool, Dribbble, Linkedin } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Social {
  id: string;
  label: string;
  href: string;
  Icon: LucideIcon;
}

export const socials: Social[] = [
  { id: "instagram", label: "Instagram", href: "https://instagram.com/9644759192", Icon: Instagram },
  { id: "behance", label: "Behance", href: "#", Icon: PenTool },
  { id: "dribbble", label: "Dribbble", href: "#", Icon: Dribbble },
  { id: "linkedin", label: "LinkedIn", href: "#", Icon: Linkedin },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];
