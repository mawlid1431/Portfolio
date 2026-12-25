import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import SeoIntro from "@/components/home/SeoIntro";
import SeoExpertise from "@/components/home/SeoExpertise";
import JsonLd from "@/components/layout/JsonLd";
import Stats from "@/components/home/Stats";
import Pillars from "@/components/home/Pillars";
import Work from "@/components/home/Work";
import Services from "@/components/home/Services";
import Testimonial from "@/components/home/Testimonial";
import Faq from "@/components/home/Faq";
import Finale from "@/components/layout/Finale";
import Footer from "@/components/layout/Footer";
import { fetchSiteImageMap, resolveSiteImage } from "@/lib/server/images";
import { fetchPublicFaqs } from "@/lib/server/cms";
import { fetchPublicProjects } from "@/lib/server/projects";
import { buildFaqStructuredData } from "@/lib/seo/structured-data";
import { seoLongDescription } from "@/lib/seo/site-metadata";

export const metadata: Metadata = {
  title: "Mowlid Haibe — Malitos · Devmalitos Portfolio",
  description: seoLongDescription,
  alternates: { canonical: "/" },
};

export const revalidate = 60;

export default async function Home() {
  const [images, projects, faqs] = await Promise.all([
    fetchSiteImageMap(),
    fetchPublicProjects(),
    fetchPublicFaqs(),
  ]);

  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const faqStructuredData = buildFaqStructuredData(faqs);

  return (
    <main>
      <JsonLd data={faqStructuredData} />
      <Hero heroSrc={resolveSiteImage(images, "hero", 1400)} />
      <SeoIntro />
      <SeoExpertise />
      <Stats />
      <Pillars workingSrc={resolveSiteImage(images, "working", 1400)} />
      <Work
        featured={featured}
        portraitSrc={resolveSiteImage(images, "portrait", 1200)}
      />
      <Services />
      <Testimonial />
      <Faq items={faqs} />
      <Finale mediaSrc={resolveSiteImage(images, "working", 1400)} />
      <Footer />
    </main>
  );
}
