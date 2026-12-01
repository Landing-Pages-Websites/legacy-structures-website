import type { Metadata } from "next";
import Image from "next/image";
import QuoteForm from "@/components/QuoteForm";
import ProductSection from "@/components/ProductSection";
import DisclaimerText from "@/components/DisclaimerText";
import DesignerCTA from "@/components/DesignerCTA";
import PricingGuideSection from "@/components/PricingGuideSection";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import ProductSchema from "@/components/ProductSchema";
import { siteAssets } from "@/lib/site-assets";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Chicken Coops Near Me | Hudson Falls, NY | Legacy Structures",
  description:
    "Find agricultural-grade chicken coops near Hudson Falls, NY for cold-climate flocks. Choose 6' or 8' widths, six nesting boxes, and local delivery options.",
  path: "/chicken-coops",
  canonicalHost: "https://www.legacystructuresusa.com",
});

const CHICKEN_COOP_IMAGE = "/images/source-assets/BYO-ChickenCoops.png";

export default function ChickenCoopsPage() {
  return (
    <div>
      <PageHero
        title="Chicken Coops"
        subtitle="Safe, practical, and affordable backyard chicken coops."
        backgroundImage={siteAssets.categoryPage.chickenCoops.src}
        variant="navy"
      />

      {/* Hero Image + Quote Form Row */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
          {/* Left - Hero Image + 3D Designer CTA */}
          <div className="lg:w-[67%]">
            <Image
              src={siteAssets.categoryPage.chickenCoops.src}
              alt="Chicken Coops by Legacy Structures"
              width={siteAssets.categoryPage.chickenCoops.width}
              height={siteAssets.categoryPage.chickenCoops.height}
              className="w-full h-auto"
              sizes="(max-width: 1024px) 100vw, 67vw"
            />
            <a data-mega-cta="3d-designer" href="https://orders.barnportal.com/myquote?dealerid=&dir=1&template=52" target="_blank" rel="noopener noreferrer" className="block">
              <Image
                src={siteAssets.categoryPage.designerCta.src}
                alt="3D Designer - Design Your Own Building"
                width={siteAssets.categoryPage.designerCta.width}
                height={siteAssets.categoryPage.designerCta.height}
                className="w-full h-auto"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 67vw"
              />
            </a>
          </div>
          {/* Right - Quote Form */}
          <div className="lg:w-[33%]">
            <QuoteForm title="Request Your" titleSpan="FREE Chicken Coop Quote!" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white max-w-7xl mx-auto px-4 py-10">
        <FadeIn>
          <h2 className="page-content-heading">
            Chicken Coops for Sale in Hudson Falls, NY
          </h2>
          <h3 className="text-[#1a3a5c] text-2xl font-bold mb-3">
            How to Choose a Portable Chicken Coop for Winter Use
          </h3>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            If you’re comparing chicken coop ideas for a cold-weather flock, start with the space your flock needs, how you’ll access the coop in winter, and how you’ll manage airflow, nesting, and cleaning. A portable storage building for a chicken flock should provide practical shelter while leaving room to plan the fenced run, site access, and seasonal care. Legacy Structures chicken coops give you features to compare: 6-foot or 8-foot widths, several length options, a 3-foot barn door, two windows for ventilation, a roosting ladder, six nesting boxes, and an exterior hatch for collecting eggs. The small chicken door can open to a fenced yard or run, so you can plan the coop around your flock and available outdoor space.
          </p>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            For winter use, choose a level, well-drained location and plan how you will keep bedding dry while maintaining ventilation. The product page notes that buildings may not suit every climate or environment without additional modifications, so ask about the options and site preparation your flock may need before ordering. Coops are available in 6-foot or 8-foot widths with several length options depending on your needs.
          </p>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            Planning your flock? Read our <a href="/blog/chicken-coop-buying-guide">Chicken Coop Buying Guide</a> for practical sizing, predator protection, ventilation, and everyday care considerations before you choose a coop.
          </p>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            Each Chicken Coop includes a 3ft barn door on the end for easy access, two 24&quot; x 27&quot; single-pane windows for fresh air and ventilation, a roosting ladder, and raised nesting boxes with an exterior hatch so you can easily collect eggs. There&apos;s even a small chicken door to give your flock access to roam the yard or a fenced-in area. Coops are available in either 6ft or 8ft widths with several length options depending on your needs.
          </p>
          <p className="mb-8">
            <a href="#pricing-form" className="text-[#c0392b] font-bold underline">
              Download Our FREE Pricing Guide
            </a>
          </p>
        </FadeIn>

        {/* Chicken Coops */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="ABOUT OUR CHICKEN COOPS"
            description="Our Chicken Coops offer a practical, low-maintenance solution for anyone looking to raise chickens in a safe and secure backyard setup. These buildings are designed to protect your flock from predators while offering great airflow and easy access for cleaning and egg gathering. Each coop features a gable-style roof, a 3ft wooden barn door on the end, two 24&quot; x 27&quot; single-pane windows, a roosting ladder, and six nesting boxes with exterior hatch access for convenient egg collection. A small chicken door gives your flock access to roam in a fenced yard or run. These coops are available in both T1-11 siding and LP Smart Panel&#8482; siding and come in the following sizes:"
            image={CHICKEN_COOP_IMAGE}
            imageAlt="Chicken Coop"
            sizeGroups={[
              { label: "6' WIDE", sizes: ["6x8", "6x10", "6x12"] },
              { label: "8' WIDE", sizes: ["8x8", "8x10", "8x12"] },
            ]}
          />
        </div>
        </FadeIn>

        <FadeIn>
          <section className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
            <h2 className="page-content-heading">Choose a Chicken Coop Size and Feature Set</h2>
            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              Start with your current flock, any birds you may add, and the space you need for roosts, nesting boxes, feeders, waterers, and a person to clean. The right footprint depends on your flock and daily routine, so use the sizes below as a starting point and ask our local team about the layout that fits your property.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full min-w-[760px] border-collapse text-left text-[#5a6c7e]">
                <caption className="sr-only">Compare chicken coop widths, available lengths, and footprint planning considerations.</caption>
                <thead>
                  <tr className="bg-[#1a3a5c] text-white">
                    <th scope="col" className="border border-[#d9e1e8] p-3">Width</th>
                    <th scope="col" className="border border-[#d9e1e8] p-3">Available lengths</th>
                    <th scope="col" className="border border-[#d9e1e8] p-3">How to compare the footprint</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" className="border border-[#d9e1e8] p-3 text-[#1a3a5c]">6 feet wide</th>
                    <td className="border border-[#d9e1e8] p-3">6x8, 6x10, 6x12</td>
                    <td className="border border-[#d9e1e8] p-3">Consider this width when your site is more limited or your flock plan is more compact. Confirm the interior arrangement and future flock plans before choosing a length.</td>
                  </tr>
                  <tr className="bg-[#f8fafb]">
                    <th scope="row" className="border border-[#d9e1e8] p-3 text-[#1a3a5c]">8 feet wide</th>
                    <td className="border border-[#d9e1e8] p-3">8x8, 8x10, 8x12</td>
                    <td className="border border-[#d9e1e8] p-3">Consider this width when you want more room to arrange roosts, nesting boxes, feeders, and waterers. Ask the local team which layout and length fit your intended flock.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-[#1a3a5c] text-2xl font-bold mb-3">Features to plan around</h3>
            <ul className="text-[#5a6c7e] leading-relaxed list-disc pl-6 mb-6 space-y-2">
              <li><strong>Nesting:</strong> Each coop includes six raised nesting boxes with an exterior hatch for convenient egg collection.</li>
              <li><strong>Roosting:</strong> A roosting ladder is included. Plan roost placement around airflow, access, and your daily cleaning route.</li>
              <li><strong>Ventilation:</strong> Two 24&quot; x 27&quot; single-pane windows provide fresh air and ventilation. Site and climate matter, so ask about options or modifications for your property.</li>
              <li><strong>Access:</strong> A 3-foot barn door on the end supports routine access, and a small chicken door can connect the coop to a fenced yard or run.</li>
            </ul>
            <p className="text-[#5a6c7e] leading-relaxed mb-0">
              <strong>Need help matching a width and length to your flock plan? <a href="tel:5185442889" className="text-[#c0392b] underline">Call Legacy Structures at 518-544-2889</a> for a local chicken coop quote and ask about delivery, site preparation, and available options.</strong>
            </p>
          </section>
        </FadeIn>

        <DisclaimerText />
        <DesignerCTA />
        <PricingGuideSection />
      </div>
      <ProductSchema
        name="Chicken Coops"
        description="Safe, practical, and affordable backyard chicken coops with 6 nesting boxes, exterior hatch, roosting ladder, and chicken door. Available in 6ft and 8ft widths."
        image="https://www.legacystructuresusa.com/images/source-assets/BYO-ChickenCoops.png"
        url="https://www.legacystructuresusa.com/chicken-coops"
        price="$2,964+"
      />
    </div>
  );
}
