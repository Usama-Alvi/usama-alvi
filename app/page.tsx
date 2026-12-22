import Hero from "@/components/home/Hero";
import Bands from "@/components/home/Bands";
import About from "@/components/home/About";
import Featured from "@/components/home/Featured";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import Numbers from "@/components/home/Numbers";
import { getFeatured, getProjects } from "@/lib/projects";

export default function Home() {
  const all = getProjects();
  const featured = getFeatured(5);
  return (
    <>
      <Hero latest={[...all].sort((a, b) => String(b.year).localeCompare(String(a.year)))[0]} projects={all} />
      <Bands />
      <About />
      <Featured projects={featured} total={all.length} />
      <Services projects={all} />
      <Process projects={all} />
      <Numbers covers={all} />
    </>
  );
}
