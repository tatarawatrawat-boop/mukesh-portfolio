export type ProjectCategory =
  | "Fashion"
  | "Beauty & Skincare"
  | "Real Estate"
  | "Electronics"
  | "Food & Restaurant"
  | "Social Media"
  | "Fashion Editorial"
  | "Product Advertising"
  | "Video Editing";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  image?: string;
  video?: string;
  description: string;
}

export const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Fashion",
  "Beauty & Skincare",
  "Real Estate",
  "Electronics",
  "Food & Restaurant",
  "Social Media",
  "Fashion Editorial",
  "Product Advertising",
  "Video Editing",
];

export const projects: Project[] = [
  // --- Existing projects (kept, re-mapped into the current category taxonomy) ---
  {
    id: "smartwatch-ad",
    title: "Smartwatch Advertisement",
    category: "Electronics",
    image: "/images/smartwatch-ad.png",
    description:
      "Modern smartwatch advertising creative focused on product features and visual presentation.",
  },
  {
    id: "skincare-ad",
    title: "Skincare Product Creative",
    category: "Beauty & Skincare",
    image: "/images/skincare-ad.png",
    description:
      "Premium skincare advertising creative with a clean and elegant product-focused presentation.",
  },
  {
    id: "coffee-ad",
    title: "Coffee Advertisement",
    category: "Food & Restaurant",
    image: "/images/coffee-ad.png",
    description:
      "Premium coffee advertising creative designed to create a strong visual impact and promote the product.",
  },
  {
    id: "luxury-perfume-ad",
    title: "Luxury Perfume Creative",
    category: "Product Advertising",
    image: "/images/luxury-perfume-ad.png",
    description:
      "Premium perfume advertising creative with a luxury visual style and strong product presentation.",
  },
  {
    id: "video-editing-sample-01",
    title: "Video Editing Sample 01",
    category: "Video Editing",
    video: "/videos/video-editing-sample-01.mp4",
    description:
      "A creative video editing sample showcasing clean cuts, transitions, pacing and visual storytelling.",
  },

  // --- Newly added designs ---
  {
    id: "fashion-sale-design",
    title: "Modern Fashion Sale Campaign",
    category: "Fashion",
    image: "/images/fashion-sale-design.png",
    description:
      "Bold fashion sale campaign creative designed to grab attention and boost seasonal promotions.",
  },
  {
    id: "skincare-product-design",
    title: "Natural Skincare Product Campaign",
    category: "Beauty & Skincare",
    image: "/images/skincare-product-design.png",
    description:
      "Clean, natural skincare product campaign with an elegant, skin-focused visual presentation.",
  },
  {
    id: "real-estate-design",
    title: "Luxury Real Estate Advertising Campaign",
    category: "Real Estate",
    image: "/images/real-estate-design.png",
    description:
      "Premium real estate advertising creative showcasing property with a high-end, aspirational style.",
  },
  {
    id: "smartwatch-product-design",
    title: "Smartwatch Product Advertisement",
    category: "Electronics",
    image: "/images/smartwatch-product-design.png",
    description:
      "Sleek smartwatch product advertisement highlighting design, features and modern lifestyle appeal.",
  },
  {
    id: "food-restaurant-design",
    title: "Premium Burger Restaurant Campaign",
    category: "Food & Restaurant",
    image: "/images/food-restaurant-design.png",
    description:
      "Appetizing burger restaurant campaign crafted to make the food look irresistible and drive footfall.",
  },
  {
    id: "social-media-designs-collection",
    title: "Multi-Industry Social Media Campaigns",
    category: "Social Media",
    image: "/images/social-media-designs-collection.png",
    description:
      "A collection of social media creatives spanning multiple industries, built for engagement and brand reach.",
  },
  {
    id: "fashion-editorial-design",
    title: "Premium Fashion Editorial Campaign",
    category: "Fashion Editorial",
    image: "/images/fashion-editorial-design.png",
    description:
      "Editorial-style fashion campaign with a refined, magazine-inspired visual direction.",
  },
  {
    id: "skincare-glow-design",
    title: "Radiant Glow Skincare Campaign",
    category: "Beauty & Skincare",
    image: "/images/skincare-glow-design.png",
    description:
      "Glow-focused skincare creative emphasizing healthy, radiant skin with a soft, premium look.",
  },
];
