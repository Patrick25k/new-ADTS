import { MapPin, Users, Globe } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { StatRow } from "@/components/site/stat-row";
import { SectionHeading } from "@/components/site/section-heading";
import { PhotoStrip } from "@/components/site/photo-strip";

function IconHeading({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-start">
      <div className="icon-badge h-12 w-12">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <h2 className="t-h2 mb-4 text-ink">
          {title}
        </h2>
        <p className="text-base leading-relaxed text-foreground/75 text-pretty md:text-[1.0625rem]">{children}</p>
      </div>
    </div>
  );
}

export default function WhereWeWork() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Where We Work"
        subtitle="Operating across Rwanda with regional reach throughout the Great Lakes region"
        image="/images/image_28.jpeg"
        imageAlt="ADTS Rwanda working across communities"
      />

      {/* Primary Operations */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <IconHeading icon={MapPin} title="Rwanda - Our Home Base">
              ADTS Rwanda is headquartered in Kigali and operates programs
              across multiple districts throughout Rwanda. Our work reaches
              both urban and rural communities, with a particular focus on
              areas with high rates of poverty, gender-based violence, and
              limited access to services.
            </IconHeading>

            <PhotoStrip
              className="mb-6"
              photos={[
                { src: "/images/community/community-20.jpeg", alt: "A woman tending her pig outside a rural home" },
                { src: "/images/community/community-12.jpeg", alt: "Traders at a market stall" },
                { src: "/images/community/community-18.jpeg", alt: "A woman beside her pig pen", position: "center 40%" },
              ]}
            />

            <div className="grid gap-6 md:grid-cols-2">
              <div className="surface p-7">
                <h3 className="t-h4 mb-4 text-ink">Office Locations</h3>
                <div className="space-y-2 text-foreground/75">
                  <p>Muhima, KN 55 St, Kigali</p>
                  <p>Kinyinya, KG 380 St 7, Kigali</p>
                  <p>PO Box: 6328 Kigali, Rwanda</p>
                </div>
              </div>
              <div className="surface p-7">
                <h3 className="t-h4 mb-4 text-ink">
                  Contact Information
                </h3>
                <div className="space-y-2 text-foreground/75">
                  <p>Phone: +250 788 308 255</p>
                  <p>Email: rwandaadts@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Reach */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <IconHeading icon={Globe} title="Great Lakes Region">
              Beyond Rwanda, ADTS extends its Training for Transformation
              programs to community mobilizers and trainers from across the
              Great Lakes region, including:
            </IconHeading>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                { name: "Rwanda", note: "Primary operations and programs" },
                { name: "Burundi", note: "Training and capacity building" },
                {
                  name: "Democratic Republic of Congo",
                  note: "Training and capacity building",
                },
              ].map((c, i) => (
                <div
                  key={c.name}
                  className={`rounded-xl p-7 ${i === 0 ? "bg-ink text-white" : "border border-border bg-white"}`}
                >
                  <h3 className={`t-h4 mb-2 ${i === 0 ? "text-white" : "text-ink"}`}>
                    {c.name}
                  </h3>
                  <p className={i === 0 ? "text-white/75" : "text-foreground/70"}>{c.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Beneficiaries */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <IconHeading icon={Users} title="Who We Serve">
              Our programs reach diverse groups across the communities where
              we work:
            </IconHeading>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  t: "Women & Girls",
                  d: "Especially the poorest women, survivors of domestic violence, and teen mothers",
                },
                {
                  t: "Youth",
                  d: "Young people seeking education, skills, and opportunities",
                },
                {
                  t: "Families & Couples",
                  d: "Households affected by domestic violence and conflict",
                },
                {
                  t: "Vulnerable Groups",
                  d: "Widows, historically marginalized communities, and those living in extreme poverty",
                },
                {
                  t: "Community Leaders",
                  d: "Mobilizers, trainers, and local leaders driving change",
                },
                {
                  t: "General Communities",
                  d: "All community members participating in civic life and development",
                },
              ].map((g) => (
                <div key={g.t} className="surface surface-hover border-l-[3px] border-l-gold p-6">
                  <h3 className="mb-2 font-semibold text-ink">{g.t}</h3>
                  <p className="text-sm leading-relaxed text-foreground/70">{g.d}</p>
                </div>
              ))}
            </div>

            <PhotoStrip
              className="mt-8"
              photos={[
                { src: "/images/community/community-11.jpeg", alt: "A smiling woman at her second-hand clothes stall" },
                { src: "/images/community/community-21.jpeg", alt: "A hairdresser at work in a salon" },
                { src: "/images/community/community-02.jpeg", alt: "Young children laughing as they wash their hands" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-ink text-white">
        <div className="site-container section">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Our Reach & Impact" tone="dark" />
            <StatRow
              tone="dark"
              items={[
                { value: "140K+", label: "People Reached" },
                { value: "86K+", label: "Women Empowered" },
                { value: "6,732", label: "Trained in TFT" },
                { value: "51K+", label: "VSL Members" },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
