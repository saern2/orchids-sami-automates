import HeroSection from "@/components/sections/hero";
import WorksWith from "@/components/sections/works-with";
import IntroSection from "@/components/sections/intro";
import WorkSection from "@/components/sections/work";
import TestimonialsSection from "@/components/sections/testimonials";
import Services from "@/components/sections/services";
import HowItWorks from "@/components/sections/how-it-works";
import IndustriesSection from "@/components/sections/industries";
import AboutMe from "@/components/sections/about-me";
import FAQ from "@/components/sections/faq";
import FinalCTASection from "@/components/sections/cta-final";
import JsonLd from "@/components/site/json-ld";
import { getSetting } from "@/lib/content";
import { faqs, services } from "@/lib/marketing";
import { founderName, siteName, siteUrl, socialLinks } from "@/lib/site";

export default async function Home() {
  const [reviews, contact] = await Promise.all([getSetting("fiverr"), getSetting("contact")]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": `${siteUrl}/#organization`,
          name: siteName,
          url: siteUrl,
          logo: `${siteUrl}/logo.png`,
          image: `${siteUrl}/logo.png`,
          description:
            "AI voice agents, chatbots, lead generation systems and n8n workflow automation for growing businesses.",
          founder: {
            "@type": "Person",
            "@id": `${siteUrl}/about#founder`,
            name: founderName,
            jobTitle: "Founder",
            url: `${siteUrl}/about`,
            sameAs: [contact?.linkedin ?? socialLinks.linkedin],
          },
          ...(contact?.email ? { email: contact.email } : {}),
          ...(contact ? { sameAs: [contact.linkedin, contact.x] } : {}),
          ...(reviews
            ? { aggregateRating: { "@type": "AggregateRating", ratingValue: reviews.rating, reviewCount: reviews.reviews, bestRating: 5 } }
            : {}),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Services",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, description: s.summary, url: `${siteUrl}/services#${s.slug}` },
            })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          name: siteName,
          url: siteUrl,
          inLanguage: "en",
          publisher: { "@id": `${siteUrl}/#organization` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />

      <HeroSection reviews={reviews} />
      <WorksWith />
      <IntroSection />
      <WorkSection />
      <TestimonialsSection reviews={reviews} />
      <Services />
      <HowItWorks />
      <IndustriesSection />
      <AboutMe reviews={reviews} />
      <FAQ email={contact?.email ?? null} />
      <FinalCTASection />
    </>
  );
}
