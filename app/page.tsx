import { getAllFounders } from "@/lib/founders";
import HomepageHero from "@/components/homepage/HomepageHero";
import FounderIndex from "@/components/homepage/FounderIndex";

export default function Home() {
  const founders = getAllFounders();

  return (
    <main>
      <HomepageHero />
      <FounderIndex founders={founders} />
    </main>
  );
}
