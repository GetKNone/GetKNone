export interface Service {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  duration: string;
  description: string;
}

export const serviceCategories = [
  { id: "cosmetic-tattooing", label: "Cosmetic Tattooing" },
  { id: "lash-services", label: "Lash Services" },
  { id: "facials-skincare", label: "Facials & Skincare" },
  { id: "waxing", label: "Waxing" },
] as const;

export const services: Service[] = [
  // Cosmetic Tattooing
  { id: "microblading", name: "Microblading", category: "cosmetic-tattooing", categoryLabel: "Cosmetic Tattooing", price: 350, duration: "2-3 hrs", description: "Semi-permanent hair-like strokes for natural, fuller brows." },
  { id: "powder-brows", name: "Powder Brows", category: "cosmetic-tattooing", categoryLabel: "Cosmetic Tattooing", price: 400, duration: "2-3 hrs", description: "Soft, powdered makeup look for defined brows." },
  { id: "combo-brows", name: "Combo Brows", category: "cosmetic-tattooing", categoryLabel: "Cosmetic Tattooing", price: 450, duration: "3 hrs", description: "Best of both worlds — microblading + powder fill." },
  { id: "lip-blushing", name: "Lip Blushing", category: "cosmetic-tattooing", categoryLabel: "Cosmetic Tattooing", price: 400, duration: "2-3 hrs", description: "Enhance your natural lip color with semi-permanent tint." },
  { id: "eyeliner-tattoo", name: "Eyeliner Tattoo", category: "cosmetic-tattooing", categoryLabel: "Cosmetic Tattooing", price: 300, duration: "1.5-2 hrs", description: "Wake up with perfectly defined eyes every day." },
  { id: "beauty-marks", name: "Beauty Marks", category: "cosmetic-tattooing", categoryLabel: "Cosmetic Tattooing", price: 100, duration: "30 min", description: "Add a signature beauty mark with precision." },

  // Lash Services
  { id: "classic-full-set", name: "Classic Full Set", category: "lash-services", categoryLabel: "Lash Services", price: 150, duration: "2 hrs", description: "Natural, elegant lash extensions for everyday beauty." },
  { id: "volume-full-set", name: "Volume Full Set", category: "lash-services", categoryLabel: "Lash Services", price: 200, duration: "2.5 hrs", description: "Fuller, more dramatic lash look with handmade fans." },
  { id: "mega-volume-set", name: "Mega Volume Set", category: "lash-services", categoryLabel: "Lash Services", price: 250, duration: "3 hrs", description: "Maximum fullness and drama for a bold look." },
  { id: "lash-fill-2wk", name: "Lash Fill (2 Weeks)", category: "lash-services", categoryLabel: "Lash Services", price: 65, duration: "1 hr", description: "Maintain your lashes with a 2-week touch-up." },
  { id: "lash-fill-3wk", name: "Lash Fill (3 Weeks)", category: "lash-services", categoryLabel: "Lash Services", price: 85, duration: "1.5 hrs", description: "Maintain your lashes with a 3-week touch-up." },
  { id: "lash-lift-tint", name: "Lash Lift & Tint", category: "lash-services", categoryLabel: "Lash Services", price: 85, duration: "1 hr", description: "Natural curl and color for your own lashes." },

  // Facials & Skincare
  { id: "signature-facial", name: "Signature Facial", category: "facials-skincare", categoryLabel: "Facials & Skincare", price: 85, duration: "1 hr", description: "Customized facial treatment for glowing skin." },
  { id: "anti-aging-facial", name: "Anti-Aging Facial", category: "facials-skincare", categoryLabel: "Facials & Skincare", price: 120, duration: "1.5 hrs", description: "Turn back time with advanced anti-aging treatments." },
  { id: "acne-treatment", name: "Acne Treatment Facial", category: "facials-skincare", categoryLabel: "Facials & Skincare", price: 95, duration: "1 hr", description: "Deep cleansing treatment targeting breakouts." },
  { id: "chemical-peel", name: "Chemical Peel", category: "facials-skincare", categoryLabel: "Facials & Skincare", price: 100, duration: "45 min", description: "Reveal fresh, renewed skin with professional peels." },
  { id: "dermaplaning", name: "Dermaplaning", category: "facials-skincare", categoryLabel: "Facials & Skincare", price: 75, duration: "45 min", description: "Smooth, exfoliated skin with instant results." },
  { id: "microneedling", name: "Microneedling", category: "facials-skincare", categoryLabel: "Facials & Skincare", price: 200, duration: "1 hr", description: "Stimulate collagen for firmer, smoother skin." },

  // Waxing
  { id: "full-face-wax", name: "Full Face Wax", category: "waxing", categoryLabel: "Waxing", price: 45, duration: "30 min", description: "Complete face waxing for smooth, clean skin." },
  { id: "brow-wax", name: "Brow Wax & Shape", category: "waxing", categoryLabel: "Waxing", price: 20, duration: "15 min", description: "Perfectly shaped brows with precision waxing." },
  { id: "upper-lip", name: "Upper Lip", category: "waxing", categoryLabel: "Waxing", price: 12, duration: "10 min", description: "Quick and gentle upper lip hair removal." },
  { id: "full-leg", name: "Full Leg Wax", category: "waxing", categoryLabel: "Waxing", price: 65, duration: "45 min", description: "Silky smooth legs from hip to toe." },
  { id: "brazilian", name: "Brazilian Wax", category: "waxing", categoryLabel: "Waxing", price: 65, duration: "30 min", description: "Professional Brazilian wax in a comfortable setting." },
  { id: "underarm", name: "Underarm Wax", category: "waxing", categoryLabel: "Waxing", price: 25, duration: "15 min", description: "Clean, smooth underarms with lasting results." },
];

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function getServicesByCategory(category: string): Service[] {
  return services.filter((s) => s.category === category);
}
