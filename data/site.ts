import {
  Instagram,
  Linkedin,
  PenTool,
  Dribbble,
  type LucideIcon,
} from "lucide-react";

/**
 * SINGLE SOURCE OF TRUTH for editable site/personal information.
 * Update your real details here. Anything you don't have yet can stay as a
 * placeholder ("#") — no fake profiles are invented.
 */

export const profile = {
  name: "Mukesh Rawat",
  role: "Advertisement & Social Media Designer",
  email: "mukesh9644759192@gmail.com",
  /** Local phone number (with leading 0) — used for tel: and display. */
  phone: "9644759192",
  /** International format without leading 0 — used for wa.me links. */
  whatsapp: "919644759192",
  location: "Bhopal, India",
  description:
    "Creating high-quality advertisement, social media and product creatives that help brands stand out.",
  siteUrl: "https://mukeshrawat.design",
};

export interface Social {
  id: string;
  label: string;
  href: string;
  Icon: LucideIcon;
}

export const socials: Social[] = [
  { id: "instagram", label: "Instagram", href: "https://instagram.com/9644759192", Icon: Instagram },
  // Replace "#" with your real profile URLs when available.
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

export const footerServices = [
  "Advertisement Design",
  "Social Media Design",
  "Product Ad Creatives",
  "E-commerce Creative Design",
  "Promotional Design",
  "Creative Graphic Design",
];
