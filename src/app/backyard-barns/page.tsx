import type { Metadata } from "next";
import Image from "next/image";
import QuoteForm from "@/components/QuoteForm";
import ProductSection from "@/components/ProductSection";
import DisclaimerText from "@/components/DisclaimerText";
import DesignerCTA from "@/components/DesignerCTA";
import PricingGuideSection from "@/components/PricingGuideSection";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import { siteAssets } from "@/lib/site-assets";
import { createPageMetadata } from "@/lib/metadata";
import { BRAND } from "@/lib/constants";

const baseMetadata = createPageMetadata({
  title: "Backyard Barns for Sale in Hudson Falls | Legacy Structures",
  description:
    "Backyard barns for sale near Hudson Falls, with lofted styles, usable storage, custom options, delivery, and a 5-year warranty. Browse models today.",
  path: "/backyard-barns",
});

export const metadata: Metadata = {
  ...baseMetadata,
  alternates: {
    ...(baseMetadata.alternates ?? {}),
    canonical: "https://www.legacystructuresusa.com/backyard-barns",
  },
  openGraph: {
    ...(baseMetadata.openGraph ?? {}),
    url: "https://www.legacystructuresusa.com/backyard-barns",
  },
};

const BASE_URL =
  "https://legacystructuresusa.com/wp-content/themes/barndealer/assets/images";

const productSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-mini-barn",
      "name": "Legacy Structures Mini Barn",
      "description": "Compact backyard barn with 4ft sidewalls, iconic barn-style roof, available in sizes 8x8 through 12x24 with T1-11 or LP SmartPanel siding.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 12,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/backyard-barns"
      }
    },
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-lofted-barn",
      "name": "Legacy Structures Lofted Barn",
      "description": "Backyard barn with 6ft 3in sidewalls and overhead lofted storage, available in sizes 8x8 through 12x24 with T1-11 or LP SmartPanel siding.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 12,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/backyard-barns"
      }
    },
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-metal-lofted-barn",
      "name": "Legacy Structures Metal Lofted Barn",
      "description": "Cost-effective metal-sided lofted barn with 6ft sidewalls and up to 8ft of loft storage, available in sizes 8x8 through 12x28 with 29-gauge steel siding.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 13,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/backyard-barns"
      }
    }
  ]
};

export default function BackyardBarnsPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <PageHero
        title="Backyard Barns"
        subtitle="Classic barn-style storage with lofted or mini options. Built in Hudson Falls, NY."
        backgroundImage={siteAssets.categoryPage.backyardBarns.src}
        variant="navy"
      />

      {/* Hero Image + Quote Form Row */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
          {/* Left - Hero Image + 3D Designer CTA */}
          <div className="lg:w-[67%]">
            <Image
              src={siteAssets.categoryPage.backyardBarns.src}
              alt="Backyard Barns by Legacy Structures"
              width={siteAssets.categoryPage.backyardBarns.width}
              height={siteAssets.categoryPage.backyardBarns.height}
              className="w-full h-auto"
              sizes="(max-width: 1024px) 100vw, 67vw"
            />
            <a data-mega-cta="3d-designer" href="https://orders.barnportal.com/myquote?dealerid=&dir=1&template=1" target="_blank" rel="noopener noreferrer" className="block">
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
            <QuoteForm title="Request Your" titleSpan="FREE Barn Quote!" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white max-w-7xl mx-auto px-4 py-10">
        <FadeIn>
          <h2 className="page-content-heading">
            Barns come in different shapes and sizes&hellip;
          </h2>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            Backyard barns, also commonly referred to as storage barns, are one of the most effective ways to add storage space for your valuable belongings. Backyard barns have been around for thousands of years, literally. Our backyard barns are made with exacting standards and are constructed by local families not far from our lot in Hudson Falls, NY.
          </p>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            These prefab storage barns come in three basic styles: a backyard mini barn or a backyard lofted barn and our metal lofted barns. The primary difference in the buildings is the height of the sidewalls on the barns. The Lofted Barns have 6&prime; 3&Prime; sidewalls, the Metal Lofted Barns have 6ft sidewalls, and the Mini Barns have a side wall height of 4ft. Each has great value for certain applications and either barn can be customized to your specific needs. Our wooden backyard barns come in three basic finishes: pressure-treated T1-11 siding, painted LP&#8482; Smart Panel, or polyurethane siding. Our metal backyard barns are built with 29 gauge metal siding. If you live in or around Hudson Falls, NY and need storage, come by and visit us or give us a call at <a href={`tel:${BRAND.phoneTel}`} className="text-[#c0392b] underline">{BRAND.phone}</a>.
          </p>
          <p className="mb-8">
            <a href="#pricing-form" className="text-[#c0392b] font-bold underline">
              Download Our FREE Pricing Guide
            </a>
          </p>
        </FadeIn>

        {/* Backyard Barn Style Comparison */}
        <FadeIn>
          <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
            <h2 className="page-content-heading">Compare Backyard Barn Styles</h2>
            <p className="text-[#5a6c7e] leading-relaxed mb-8">
              The best backyard barn depends on how much room you need, whether you want overhead storage, and how much customization you prefer. Use this quick comparison to narrow your choices.
            </p>

            <div className="overflow-x-auto mb-10">
              <table className="w-full min-w-[760px] border-collapse text-left text-[#5a6c7e]">
                <caption className="sr-only">Backyard barn style comparison</caption>
                <thead>
                  <tr className="border-b-2 border-[#1a3a5c] text-[#1a3a5c]">
                    <th scope="col" className="p-3 font-bold">Style</th>
                    <th scope="col" className="p-3 font-bold">Best fit</th>
                    <th scope="col" className="p-3 font-bold">Storage and sizes</th>
                    <th scope="col" className="p-3 font-bold">Customization</th>
                    <th scope="col" className="p-3 font-bold">Warranty</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#d9dee3] align-top">
                    <th scope="row" className="p-3 font-bold text-[#1a3a5c]">Mini Barn</th>
                    <td className="p-3">Straightforward storage for lawn equipment, tools, and seasonal items.</td>
                    <td className="p-3">4-foot sidewalls; 8-, 10-, and 12-foot widths; sizes from 8x8 through 12x24.</td>
                    <td className="p-3">T1-11 pressure-treated or LP Smart Panel siding; pressure-treated, painted, or polyurethane finishes.</td>
                    <td className="p-3">5-year warranty on all buildings.</td>
                  </tr>
                  <tr className="border-b border-[#d9dee3] align-top">
                    <th scope="row" className="p-3 font-bold text-[#1a3a5c]">Lofted Barn</th>
                    <td className="p-3">Maximizing storage for holiday decorations, gardening supplies, and other items you want to keep off the floor.</td>
                    <td className="p-3">6-foot-3-inch sidewalls; up to 8 feet of loft storage; 8-, 10-, and 12-foot widths; sizes from 8x8 through 12x24.</td>
                    <td className="p-3">T1-11 pressure-treated or LP Smart Panel siding; pressure-treated, painted, or polyurethane finishes.</td>
                    <td className="p-3">5-year warranty on all buildings.</td>
                  </tr>
                  <tr className="align-top">
                    <th scope="row" className="p-3 font-bold text-[#1a3a5c]">Metal Lofted Barn</th>
                    <td className="p-3">Budget-conscious storage with overhead loft space.</td>
                    <td className="p-3">6-foot sidewalls; up to 8 feet of loft storage; 8-, 10-, and 12-foot widths; sizes from 8x8 through 12x28.</td>
                    <td className="p-3">29-gauge metal siding; additional sidewall and roof colors available for an extra charge; modifications are more limited, and the building is not Engineer Certified.</td>
                    <td className="p-3">5-year warranty on all buildings.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-bold text-[#1a3a5c] mb-3">Ready to Compare Your Options?</h3>
            <p className="text-[#5a6c7e] leading-relaxed">
              Use the <a href="https://orders.barnportal.com/myquote?dealerid=&dir=1&template=1" target="_blank" rel="noopener noreferrer" className="text-[#c0392b] underline">3D Shed Builder above</a> to explore sizes and options, download the <a href="#pricing-form" className="text-[#c0392b] underline">FREE Pricing Guide</a> for model details and payment examples, or request a free barn quote using the form above. You can also call Legacy Structures at <a href={`tel:${BRAND.phoneTel}`} className="text-[#c0392b] underline">{BRAND.phone}</a> with questions about a backyard barn.
            </p>
          </div>
        </FadeIn>

        {/* Storage Shed Insulation Guidance */}
        <FadeIn>
          <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
            <h2 className="page-content-heading">
              How to Insulate a Storage Shed
            </h2>
            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              Planning to use a backyard barn as a workshop or year-round storage space? You can insulate a storage shed, but the right approach depends on the building style, your climate, and how you plan to use the room.
            </p>
            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              For a wood storage shed, start with a dry, level site and address roof or floor moisture before closing the walls. Fit insulation between the wall studs, insulate the roof or ceiling, and use a properly sealed door to limit drafts. If you choose a metal-sided building, use an insulation system designed for metal framing and manage condensation so moisture does not become trapped against the panels.
            </p>
            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              Seal obvious gaps around doors and windows, keep ventilation paths clear, and follow the insulation manufacturer&apos;s instructions and local building requirements. If you plan to heat, cool, or finish the interior, ask a qualified contractor to confirm the wall, roof, electrical, and ventilation details for your project.
            </p>
            <p className="text-[#5a6c7e] leading-relaxed">
              Legacy Structures can help you compare backyard barn styles, sizes, siding, and customization options for a workshop or storage plan. Call <a href={`tel:${BRAND.phoneTel}`} className="text-[#c0392b] underline">{BRAND.phone}</a> or <a href="#pricing-form" className="text-[#c0392b] underline">download our FREE Pricing Guide</a> to take the next step.
            </p>
          </div>
        </FadeIn>

        {/* Mini Barns */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="About Our Mini Barns"
            description="Our Mini Barns offer one of the lowest barriers of entry to a Backyard Outfitter building. These buildings come with an iconic barn-style roof. Unlike the Lofted Barns, the Mini Barn comes with 4ft side walls. The 8ft wide buildings come with a single barn door while the 10ft wide version comes with double doors. This building is available in T1-11 siding or LP Smart Panel&#8482; siding. The Mini Barn comes in the following sizes:"
            image={`${BASE_URL}/BARN-OHB_pimg2.png`}
            imageAlt="Mini Barn"
            sizeGroups={[
              { label: "8' WIDE", sizes: ["8x8", "8x10", "8x12", "8x16"] },
              { label: "10' WIDE", sizes: ["10x10", "10x12", "10x14", "10x16", "10x20"] },
              { label: "12' WIDE", sizes: ["12x16", "12x20", "12x24"] },
            ]}
          />
        </div>
        </FadeIn>

        {/* Lofted Barns */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="About Our Lofted Barns"
            description="Our lofted barns are the ideal solution for those who want to store their stuff. Unlike our Mini Barns which can have slightly lower side walls, our Lofted Barns come with overhead &quot;lofted&quot; storage built into the structure. These buildings are perfect for storing holiday decorations, gardening supplies, or anything that you'd like to keep up off the floor. Up to 8ft of lofted is included. The 8ft wide model comes with a single door while the 10ft wide model comes with double doors. This model is available in T1-11 siding or LP Smart Panel&#8482; siding. The Lofted Barn comes in the following sizes:"
            image="/images/optimized-assets/featured/lofted-barn-7.webp"
            imageAlt="Lofted Barn"
            sizeGroups={[
              { label: "8' WIDE", sizes: ["8x8", "8x10", "8x12", "8x16"] },
              { label: "10' WIDE", sizes: ["10x10", "10x12", "10x14", "10x16", "10x20"] },
              { label: "12' WIDE", sizes: ["12x16", "12x20", "12x24"] },
            ]}
          />
        </div>
        </FadeIn>

        {/* Metal Lofted Barns */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="About Our Metal Lofted Barns"
            description="Our Metal Lofted Barns are a great, lower-cost alternative to our traditional Lofted Barn. With our Metal Lofted Barns, modifications are much more limited and are not Engineer Certified. However, for an additional charge, we offer several different siding and roofing colors for you to choose from. Up to 8ft of loft is included. 36in on center studs and trusses come standard. Additional sidewall and roof colors are available. The Metal Lofted Barn comes in the following sizes:"
            image={`${BASE_URL}/Metal-Barns.png`}
            imageAlt="Metal Lofted Barn"
            sizeGroups={[
              { label: "8' WIDE", sizes: ["8x8", "8x10", "8x12", "8x16"] },
              { label: "10' WIDE", sizes: ["10x10", "10x12", "10x16", "10x20"] },
              { label: "12' WIDE", sizes: ["12x16", "12x20", "12x24", "12x28"] },
            ]}
          />
        </div>
        </FadeIn>

        <DisclaimerText />
        <DesignerCTA />
        <PricingGuideSection />
      </div>
    </div>
  );
}
