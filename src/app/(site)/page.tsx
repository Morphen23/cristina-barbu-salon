import HomeExperience from "@/components/home/HomeExperience";
import { salon } from "@/lib/config";

export const metadata = {
  title: `${salon.name} · ${salon.byline}`,
  description: salon.description,
};

export default function HomePage() {
  return <HomeExperience />;
}