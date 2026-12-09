import Link from "next/link";
import Image from "next/image";
import { Heart, Users, Handshake, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaBand } from "@/components/site/cta-band";

const ways = [
  {
    image: "/images/image2a.jpeg",
    alt: "Donate to Meet a Need",
    icon: Heart,
    title: "Donate to Meet a Need",
    text: "Your financial support helps us meet critical needs for children and families, providing resources for education, healthcare, and economic empowerment.",
    cta: "Make a Donation",
    style: "btn-primary",
  },
  {
    image: "/images/act2.jpg",
    alt: "Become a Volunteer",
    icon: Users,
    title: "Become a Volunteer",
    text: "Use your talents and time to deliver direct positive impact to families and communities. Join our team of dedicated volunteers making a difference.",
    cta: "Volunteer Now",
    style: "btn-gold",
  },
  {
    image: "/images/image_12.jpeg",
    alt: "Partner With Us",
    icon: Handshake,
    title: "Partner With Us",
    text: "Organizations and institutions can partner with us to scale impact, share resources, and create sustainable change in communities.",
    cta: "Learn More",
    style: "btn-primary",
  },
];

const partners = [
  {
    logo: "/images/trocaire.png",
    alt: "Trocaire",
    name: "Trocaire",
    text: "Longstanding support for governance, training, peace, and capacity building since 1998",
  },
  {
    logo: "/images/npa.jpg",
    alt: "NPA",
    name: "Norwegian People's Aid (NPA)",
    text: "Gender equality, GBV programs, and policy monitoring initiatives",
  },
  {
    logo: "/images/care.gif",
    alt: "CARE International",
    name: "CARE International",
    text: "Economic empowerment and savings-related programs for vulnerable women",
  },
  {
    logo: "/images/wb.jpg",
    alt: "World Bank",
    name: "World Bank",
    text: "Unity and reconciliation project support",
  },
  {
    logo: "/images/unicef.jpeg",
    alt: "UNICEF",
    name: "UNICEF",
    text: "Capacity building on Human Rights-Based Approaches to Programming",
  },
  {
    logo: "/images/khf.jpg",
    alt: "KHF",
    name: "Korea Hope Foundation (KHF)",
    text: "Teen mothers project and vocational training support",
  },
];

export default function GetInvolvedPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        title="GET INVOLVED"
        subtitle="Join us in transforming lives and empowering communities across Rwanda"
        image="/images/image4.jpg"
        imageAlt="Volunteers helping community in Rwanda"
        imagePosition="center top"
      />

      {/* Ways to Get Involved */}
      <section className="section bg-white">
        <div className="site-container">
          <SectionHeading title="WAYS TO GET INVOLVED" />

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {ways.map(({ image, alt, icon: Icon, title, text, cta, style }) => (
              <article key={title} className="surface surface-hover group flex flex-col overflow-hidden">
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="icon-badge">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="t-h3 text-ink">
                      {title}
                    </h3>
                  </div>
                  <p className="mb-7 flex-1 leading-relaxed text-muted-foreground">{text}</p>
                  <Link href="/contact" className={`btn ${style} w-full`}>
                    {cta} <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Partners */}
      <section className="section bg-sand">
        <div className="site-container">
          <SectionHeading
            title="OUR PARTNERS"
            intro="We work with leading organizations to maximize our impact and reach more communities"
          />

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((p) => (
              <div key={p.name} className="surface flex flex-col p-7">
                <div className="mb-6 flex h-16 items-center justify-center rounded-lg bg-white">
                  <img
                    src={p.logo}
                    alt={p.alt}
                    loading="lazy"
                    className="max-h-14 w-auto max-w-[70%] object-contain"
                  />
                </div>
                <h3 className="mb-2 text-center text-lg font-semibold text-ink">{p.name}</h3>
                <p className="text-center text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="READY TO MAKE A DIFFERENCE?"
        tone="blue"
        actions={
          <Link href="/contact" className="btn btn-gold">
            Contact Us Today
          </Link>
        }
      >
        Whether you want to volunteer, donate, or partner with us, your
        involvement can transform lives
      </CtaBand>
    </div>
  );
}
