import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
  title: "Portable Cabins for Sale in New York",
  description:
    "Shop portable cabins for sale in New York from Legacy Structures. Explore sizes and uses for hunting cabins, home offices, and more. Get a free quote.",
  path: "/portable-cabins",
});

export const metadata: Metadata = {
  ...baseMetadata,
  alternates: {
    ...(baseMetadata.alternates ?? {}),
    canonical: "https://www.legacystructuresusa.com/portable-cabins",
  },
  openGraph: {
    ...(baseMetadata.openGraph ?? {}),
    url: "https://www.legacystructuresusa.com/portable-cabins",
  },
};

const BASE_URL =
  "https://legacystructuresusa.com/wp-content/themes/barndealer/assets/images";

const STANDARD_CABIN_SIZES = [
  { label: "8' WIDE", sizes: ["8x10", "8x12", "8x16"] },
  { label: "10' WIDE", sizes: ["10x10", "10x12", "10x14", "10x16", "10x20"] },
  { label: "12' WIDE", sizes: ["12x16", "12x20", "12x24", "12x32", "12x36", "12x40"] },
  { label: "14' WIDE", sizes: ["14x24", "14x28", "14x32", "14x36", "14x40"] },
  { label: "16' WIDE", sizes: ["16x24", "16x28", "16x32", "16x36", "16x40"] },
];

const DELUXE_CABIN_SIZES = [
  { label: "12' WIDE", sizes: ["12x24", "12x28", "12x32", "12x36", "12x40"] },
  { label: "14' WIDE", sizes: ["14x24", "14x28", "14x32", "14x36", "14x40"] },
  { label: "16' WIDE", sizes: ["16x24", "16x28", "16x32", "16x36", "16x40"] },
];

const portableCabinFaqs = [
  {
    question: "What can I use a portable cabin for?",
    answer:
      "Our pre-fab cabins can be used as a hunting cabin, home office, “she-shed,” “man-cave,” or even a tiny home. Legacy Structures does not sell tiny homes, but several customers have finished out cabins for their needs pursuant to local building codes.",
  },
  {
    question: "What sizes are available for portable cabins?",
    answer:
      "Our cabins start as small as 8ft x 10ft and come as big as 16ft x 40ft, depending on location and model. Available sizes vary by cabin style.",
  },
  {
    question: "What is the difference between a Utility and Lofted cabin?",
    answer:
      "The Utility version provides 8ft sidewalls. The Lofted version provides built-in overhead lofted storage. Both versions are available across the cabin styles shown on this page, subject to size and location availability.",
  },
  {
    question: "Can I customize a portable cabin?",
    answer:
      "Cabin features vary by model. Side Porch Cabins include a 4ft x 8ft porch and allow the 2ft x 3ft windows to be placed where you like. Playhouse Cabins include a 4ft porch, a house-style walk-in door, and three 2ft x 3ft windows. Deluxe Cabins include up to an 8ft porch, three bay windows, and a house-style walk-in door.",
  },
  {
    question: "How is portable cabin delivery planned?",
    answer:
      "Legacy Structures offers free delivery within 30 miles of Hudson Falls for qualifying orders; locations farther away may have an additional delivery charge. Before ordering, confirm the building location, access for the delivery team, local zoning or permit requirements, and any site preparation your property needs. Availability, delivery pricing, and model specifications can vary by location.",
  },
  {
    question: "How do I request a portable cabin quote?",
    answer:
      "Request a free cabin quote to discuss styles, size, delivery, and current availability. Call 518-544-2889 or use the quote form on this page.",
  },
];

const productSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-utility-side-porch-cabin",
      "name": "Legacy Structures Utility Side Porch Cabin",
      "description": "Prefab cabin with 8ft sidewalls, 4ft porch, 9-lite door, available in sizes 8x10 through 16x40.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 19,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/portable-cabins"
      }
    },
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-lofted-side-porch-cabin",
      "name": "Legacy Structures Lofted Side Porch Cabin",
      "description": "Prefab cabin with overhead loft storage, 4ft porch, 9-lite door, available in sizes 8x10 through 16x40.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 19,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/portable-cabins"
      }
    },
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-utility-playhouse-cabin",
      "name": "Legacy Structures Utility Playhouse Cabin",
      "description": "Prefab cabin with 8ft sidewalls, 4ft porch, house-style door, 3 windows, available in sizes 8x10 through 16x40.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 19,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/portable-cabins"
      }
    },
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-lofted-playhouse-cabin",
      "name": "Legacy Structures Lofted Playhouse Cabin",
      "description": "Prefab cabin with overhead loft storage, 4ft porch, house-style door, 3 windows, available in sizes 8x10 through 16x40.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 19,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/portable-cabins"
      }
    },
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-deluxe-utility-cabin",
      "name": "Legacy Structures Deluxe Utility Cabin",
      "description": "Prefab cabin with 8ft sidewalls, 8ft porch, bay windows, available in sizes 12x24 through 16x40.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 12,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/portable-cabins"
      }
    },
    {
      "@type": "Product",
      "@id": "https://legacystructuresusa.com/#product-deluxe-lofted-cabin",
      "name": "Legacy Structures Deluxe Lofted Cabin",
      "description": "Prefab cabin with overhead loft storage, 8ft porch, bay windows, available in sizes 12x24 through 16x40.",
      "brand": { "@id": "https://legacystructuresusa.com/#organization" },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": 12,
        "availability": "https://schema.org/InStock",
        "url": "https://www.legacystructuresusa.com/portable-cabins"
      }
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "url": "https://www.legacystructuresusa.com/portable-cabins",
  "mainEntity": portableCabinFaqs.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

export default function PortableCabinsPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        title="Portable Cabins"
        subtitle="Home office, hunting cabin, she-shed, or tiny home — our cabins are a blank canvas."
        backgroundImage={siteAssets.categoryPage.portableCabins.src}
        variant="navy"
      />

      {/* Hero Image + Quote Form Row */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
          {/* Left - Hero Image + 3D Designer CTA */}
          <div className="lg:w-[67%]">
            <Image
              src={siteAssets.categoryPage.portableCabins.src}
              alt="Portable Cabins by Legacy Structures"
              width={siteAssets.categoryPage.portableCabins.width}
              height={siteAssets.categoryPage.portableCabins.height}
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
            <QuoteForm title="Request Your" titleSpan="FREE Cabin Quote!" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white max-w-7xl mx-auto px-4 py-10">
        <FadeIn>
          <h2 className="page-content-heading">
            Dream big in one of our portable cabins&hellip;
          </h2>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            Our pre-fab cabins are one of the most popular structures we sell. These buildings have many possible uses, such as a hunting cabin, home office, &ldquo;she-shed,&rdquo; &ldquo;man-cave,&rdquo; or even a tiny home. While we do not sell tiny homes, several of our customers have done the necessary work to properly finish out one of the cabins pursuant to their local building codes.
          </p>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            Our cabins start out as small as 8ft x 10ft and come as big as 16ft x 40ft (depending on location.) We offer three basic styles of cabins: Side Porch Cabins, Playhouse Cabins, and Deluxe Cabins. Each building has its own unique advantage.
          </p>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            The Side Porch Cabin is what some refer to as a &ldquo;his &amp; hers&rdquo; cabin since it has a work area to be used for gardening or other uses as well as a large storage area. The Playhouse Cabin comes with 4ft of porch as well a house-style walk-in door and three 2ft x 3ft windows. Our Deluxe Cabin comes with up to 8ft of porch as well as three bay windows and a house-style walk-in door. All three of our cabins come in either a Utility version or a Lofted version.
          </p>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            The benefit of the Utility version is the ability to have 8ft sidewalls while the benefit of the Lofted version is the built-in overhead lofted storage. If you are in the market for a prefab cabin in or around Hudson Falls, NY give us a call at <a href={`tel:${BRAND.phoneTel}`} className="text-[#c0392b] underline">{BRAND.phone}</a>.
          </p>
          <p className="text-[#5a6c7e] leading-relaxed mb-4">
            If you are comparing portable cabins for sale, read our <Link href="/blog/buy-portable-cabin-guide" className="text-[#c0392b] underline">guide to buying a portable cabin</Link> for practical help with styles, features, sizing, site preparation, and payment options.
          </p>
          <p className="mb-8">
            <a href="#pricing-form" className="text-[#c0392b] font-bold underline">
              Download Our FREE Pricing Guide
            </a>
          </p>
        </FadeIn>

        {/* Utility Side Porch Cabins */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="ABOUT OUR UTILITY SIDE PORCH CABINS"
            description="Our Utility Side Porch Cabins offer the ability to have a dedicated workspace near the porch along with a plentiful storage area. The porch is 4ft x 8ft and includes a 9 Lite Window Door which allows plenty of natural light. With the ability to place the 2' x 3' windows where you like, this building is a blank canvas awaiting your creative touch. This package includes 8ft sidewalls and double doors on the side. The Utility Side Porch Cabin comes in the following sizes:"
            image={`${BASE_URL}/side_porch_hero_1024x410.png`}
            imageAlt="Utility Side Porch Cabin"
            sizeGroups={STANDARD_CABIN_SIZES}
          />
        </div>
        </FadeIn>

        {/* Lofted Side Porch Cabins */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="ABOUT OUR LOFTED SIDE PORCH CABINS"
            description="Our Lofted Side Porch Cabins offer the ability to have a dedicated workspace near the porch along with a plentiful storage area. The porch is 4ft x 8ft and includes a 9 Lite Window Door which allows plenty of natural light. With the ability to place the 2' x 3' windows where you like, this building is a blank canvas awaiting your creative touch. This package includes double doors on the side. The Lofted Side Porch Cabin comes in the following sizes:"
            image={`${BASE_URL}/lofted-side-porch-cabin.png`}
            imageAlt="Lofted Side Porch Cabin"
            sizeGroups={STANDARD_CABIN_SIZES}
          />
        </div>
        </FadeIn>

        {/* Utility Playhouse Cabins */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="ABOUT OUR UTILITY PLAYHOUSE CABINS"
            description="If you are looking to create a home office, man-cave, or she-shed...the Utility Playhouse Cabin is a great place to start your journey. With 4ft of porch included, along with a house-style door and (3) windows...this model is a perfect blank canvas just waiting for your creative touches to finish it out. This package includes 8ft sidewalls. The Utility Playhouse Cabin comes in the following sizes:"
            image={`${BASE_URL}/utility-playhouse-cabins.png`}
            imageAlt="Utility Playhouse Cabin"
            sizeGroups={STANDARD_CABIN_SIZES}
          />
        </div>
        </FadeIn>

        {/* Lofted Playhouse Cabins */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="ABOUT OUR LOFTED PLAYHOUSE CABINS"
            description="If you are looking to create a home office, hunting cabin, or just a place for your kids to play...the Lofted Playhouse Cabin is a great place to start. With 4ft of porch included, along with a house-style door and three 2' x 3' windows...this model is a perfect blank canvas just waiting for your creative touches to finish it out. The Lofted Playhouse Cabin comes in the following sizes:"
            image={`${BASE_URL}/lofted-playhouse-cabins.png`}
            imageAlt="Lofted Playhouse Cabin"
            sizeGroups={STANDARD_CABIN_SIZES}
          />
        </div>
        </FadeIn>

        {/* Deluxe Utility Cabins */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="ABOUT OUR DELUXE UTILITY CABINS"
            description="Our Deluxe Utility Cabins are a blank canvas. Let your imagination guide you in creating the perfect setting inside this spacious building. With 8ft sidewalls, the Deluxe Utility Cabin is an ideal option for a home office, art gallery, craft room, hunting cabin, or just about anything else you could imagine. This package includes 8ft sidewalls. The Deluxe Utility Cabin comes in the following sizes:"
            image={`${BASE_URL}/deluxe-utility-cabins.png`}
            imageAlt="Deluxe Utility Cabin"
            sizeGroups={DELUXE_CABIN_SIZES}
          />
        </div>
        </FadeIn>

        {/* Deluxe Lofted Cabins */}
        <FadeIn>
        <div className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
          <ProductSection
            title="ABOUT OUR DELUXE LOFTED CABINS"
            description="Our Deluxe Lofted Cabins are a great option for many different applications. Many of our customers have turned our Deluxe Lofted Cabins into hunting cabins, music studios, crafting rooms, home offices and so much more. With ample overhead storage, the model is a great place to store holiday decorations, family keepsakes and so much more. The Deluxe Lofted Cabin comes in the following sizes:"
            image={`${BASE_URL}/deluxe-lofted-cabins.png`}
            imageAlt="Deluxe Lofted Cabin"
            sizeGroups={DELUXE_CABIN_SIZES}
          />
        </div>
        </FadeIn>

        <FadeIn>
          <section className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10">
            <h2 className="page-content-heading">Portable Cabins Near Hudson Falls, NY</h2>
            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              If you are searching for a portable cabin near Hudson Falls, NY, Legacy Structures can help you compare styles, choose a practical size, and plan delivery before ordering. Our lot is at 3570 US 4 in Hudson Falls, and we serve nearby communities in Washington, Warren, Saratoga, and the Adirondack region. Contact us to talk through your property and plans.
            </p>

            <h3 className="text-[#1a3a5c] text-2xl font-bold mb-3">Choose a cabin style that fits your plans</h3>
            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              Side Porch Cabins pair a 4-foot-by-8-foot porch with a dedicated work area and storage. Playhouse Cabins add a 4-foot porch, house-style walk-in door, and three 2-foot-by-3-foot windows for uses such as home offices, she-sheds, playrooms, or hunting cabins. Deluxe Cabins offer up to an 8-foot porch, three bay windows, and a house-style walk-in door. Each style is available in Utility and Lofted versions: choose Utility for 8-foot sidewalls or Lofted for built-in overhead storage.
            </p>

            <h3 className="text-[#1a3a5c] text-2xl font-bold mb-3">Match the size to the way you will use it</h3>
            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              Cabins range from 8x10 to 16x40, depending on location and model. Start with the main use, then consider furniture, work surfaces, storage, porch space, and a clear route for delivery. Smaller footprints can work for a focused office or hobby room. Wider and longer models give you more room for multiple uses, furnishings, and loft storage. Our team can help compare the available sizes for your property.
            </p>

            <h3 className="text-[#1a3a5c] text-2xl font-bold mb-3">Plan delivery before you order</h3>
            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              Legacy Structures offers free delivery within 30 miles of Hudson Falls for qualifying orders; locations farther away may have an additional delivery charge. Before ordering, confirm the building location, access for the delivery team, local zoning or permit requirements, and any site preparation your property needs. Availability, delivery pricing, and model specifications can vary by location.
            </p>

            <p className="text-[#5a6c7e] leading-relaxed mb-4">
              <strong>Ready to compare portable cabins for sale near you?</strong> Request your free cabin quote to discuss styles, size, delivery, and current availability. Call <a href={`tel:${BRAND.phoneTel}`} className="text-[#c0392b] underline">{BRAND.phone}</a> or use the <a href="#pricing-form" className="text-[#c0392b] underline">quote form on this page</a>.
            </p>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="border-b-[3px] border-[#1a3a5c] pb-10 mb-10" aria-labelledby="portable-cabins-faq-heading">
            <h2 id="portable-cabins-faq-heading" className="page-content-heading">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {portableCabinFaqs.map((faq) => (
                <details key={faq.question} className="border border-gray-200 p-4">
                  <summary className="cursor-pointer font-bold text-[#1a3a5c]">{faq.question}</summary>
                  <p className="mt-3 text-[#5a6c7e] leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </FadeIn>

        <DisclaimerText />
        <DesignerCTA />
        <PricingGuideSection />
      </div>
    </div>
  );
}
