import {
  Megaphone,
  Instagram,
  Package,
  BadgePercent,
  ShoppingCart,
  Palette,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: "advertisement-design",
    title: "Advertisement Design",
    description:
      "Creative advertisements designed to present products and brands professionally and attract attention.",
    Icon: Megaphone,
  },
  {
    id: "social-media-design",
    title: "Social Media Design",
    description:
      "Modern social media graphics for Instagram and other social platforms.",
    Icon: Instagram,
  },
  {
    id: "product-ad-creatives",
    title: "Product Ad Creatives",
    description:
      "Professional product-focused designs that highlight products clearly and visually.",
    Icon: Package,
  },
  {
    id: "promotional-design",
    title: "Promotional Design",
    description:
      "Creative designs for offers, discounts, launches and promotional campaigns.",
    Icon: BadgePercent,
  },
  {
    id: "ecommerce-creative-design",
    title: "E-commerce Creative Design",
    description:
      "Clean promotional graphics for products sold through online stores and marketplaces.",
    Icon: ShoppingCart,
  },
  {
    id: "creative-graphic-design",
    title: "Creative Graphic Design",
    description:
      "Modern, clean and eye-catching graphics for brands, products and marketing needs.",
    Icon: Palette,
  },
];
