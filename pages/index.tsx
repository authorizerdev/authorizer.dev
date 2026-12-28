import type { GetStaticProps } from "next";
import AiUseCase from "../components/AiUseCase";
import CompareAlternatives from "../components/CompareAlternatives";
import Database from "../components/Database";
import Faq from "../components/Faq";
import Features from "../components/Features";
import FinalCta from "../components/FinalCta";
import Hero from "../components/Hero";
import Integrate from "../components/Integrate";
import Layout from "../components/Layout";
import { homeJsonLd } from "../components/SeoJsonLd";
import Testimonials from "../components/Testimonial";
import { getSiteStats, type SiteStats } from "../lib/stats";

interface HomeProps {
  stats: SiteStats;
}

export default function Home({ stats }: HomeProps) {
  return (
    <Layout jsonLd={homeJsonLd(stats)}>
      <Hero stats={stats} />
      <Integrate />
      <AiUseCase />
      <Features />
      <CompareAlternatives />
      <Database />
      <Testimonials />
      <Faq />
      <FinalCta />
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => ({
  props: { stats: await getSiteStats() },
  revalidate: 3600,
});
