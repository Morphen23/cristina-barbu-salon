export type PortfolioItem = {
  id: string;
  src: string;
  title: string;
  category: "balayage" | "color" | "styling";
  description: string;
  featured?: boolean;
};

export const portfolio: PortfolioItem[] = [
  {
    id: "01",
    src: "/portfolio/01-balayage-before-after.jpg",
    title: "Balayage luminos",
    category: "balayage",
    description:
      "De la brunet natural la blonde dimensional — blend moale, volum și luciu de salon.",
    featured: true,
  },
  {
    id: "02",
    src: "/portfolio/02-airtouch-before-after.jpg",
    title: "AirTouch cool blonde",
    category: "balayage",
    description:
      "Transformare cool-toned cu root shadow și trecere fină — rezultat limpede, editorial.",
    featured: true,
  },
];

export const categoryLabels: Record<PortfolioItem["category"], string> = {
  balayage: "Balayage & AirTouch",
  color: "Colorimetrie",
  styling: "Tunsoare & Styling",
};

export function getFeaturedPortfolio(limit = 4): PortfolioItem[] {
  const featured = portfolio.filter((item) => item.featured);
  return (featured.length > 0 ? featured : portfolio).slice(0, limit);
}
