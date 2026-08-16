export type ProjectCategory = "Product Ads" | "Advertisement Design" | "Video Editing";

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
  "Product Ads",
  "Advertisement Design",
  "Video Editing",
];

export const projects: Project[] = [
  {
    id: "smartwatch-ad",
    title: "Smartwatch Advertisement",
    category: "Product Ads",
    image: "/images/smartwatch-ad.png",
    description:
      "Modern smartwatch advertising creative focused on product features and visual presentation.",
  },
  {
    id: "skincare-ad",
    title: "Skincare Product Creative",
    category: "Product Ads",
    image: "/images/skincare-ad.png",
    description:
      "Premium skincare advertising creative with a clean and elegant product-focused presentation.",
  },
  {
    id: "coffee-ad",
    title: "Coffee Advertisement",
    category: "Advertisement Design",
    image: "/images/coffee-ad.png",
    description:
      "Premium coffee advertising creative designed to create a strong visual impact and promote the product.",
  },
  {
    id: "luxury-perfume-ad",
    title: "Luxury Perfume Creative",
    category: "Advertisement Design",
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
];
