/**
 * Portfolio project data for the GetKNone main site (getknone.com).
 *
 * Two Unsplash images were removed (returning 404) and have been replaced:
 *   - Glow MedSpa:      photo-1540555700478-4be289fbec6e  →  photo-1560066984-138dadb4c035
 *   - The Grooming Room: photo-1585747860874-a35e0893b7fc  →  photo-1621605815971-fbc98d665033
 */

export interface PortfolioProject {
  name: string;
  tag: string;
  desc: string;
  img: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    name: "AutoElite Pro",
    tag: "Auto Shop",
    desc: "Complete collision center platform with AI estimates",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
  },
  {
    name: "The Grooming Room",
    tag: "Barber",
    desc: "Premium barbershop with online booking & loyalty",
    img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=400&fit=crop",
  },
  {
    name: "BuildRight Construction",
    tag: "Contractor",
    desc: "Lead capture & project showcase for general contractors",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop",
  },
  {
    name: "Saffron Kitchen",
    tag: "Restaurant",
    desc: "Online ordering, reservations & catering management",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
  },
  {
    name: "SparkClean",
    tag: "Home Services",
    desc: "Recurring booking system for residential cleaning",
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop",
  },
  {
    name: "Luxe & Co",
    tag: "Retail",
    desc: "Boutique storefront with inventory & POS integration",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
  },
  {
    name: "Glow MedSpa",
    tag: "Health",
    desc: "Treatment booking, before/after gallery & memberships",
    img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop",
  },
  {
    name: "Horizon Realty",
    tag: "Real Estate",
    desc: "Listing showcase, lead capture & market reports",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
  },
];
