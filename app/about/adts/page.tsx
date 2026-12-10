import { Heart, Users, BookOpen } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaBand } from "@/components/site/cta-band";
import { PhotoStrip } from "@/components/site/photo-strip";

const focusAreas = [
  {
    icon: Users,
    title: "Women's Empowerment",
    text: "We prioritise programmes that support women and girls — economic inclusion, leadership development, gender-based violence prevention and access to education — because strong women mean stronger families and communities.",
  },
  {
    icon: Heart,
    title: "Values-Driven Service",
    text: "We are guided by compassion and dignity. Our work is people-centered and seeks to protect the rights and wellbeing of every child and family we serve.",
  },
  {
    icon: Users,
    title: "Community-Led",
    text: "Programs are delivered with local partners and volunteers so that solutions are culturally appropriate, owned by communities, and sustained after external support ends.",
  },
  {
    icon: BookOpen,
    title: "Child & Family Focus",
    text: "Our interventions prioritize children and their caregivers, strengthening families so children can flourish and contribute to their communities.",
  },
];

const approach = [
  {
    title: "Women's Empowerment",
    text: "We run focused programmes for women and girls — including gender-based violence prevention, leadership and livelihoods support, and education access — so women can lead change in their families and communities.",
  },
  {
    title: "Child Protection & Safeguarding",
    text: "We lead community-based child protection initiatives to prevent abuse, respond to incidents, and strengthen local safeguarding systems so children grow up safe and secure.",
  },
  {
    title: "Education & Youth Empowerment",
    text: "We support access to quality education, life skills and mentorship so young people can complete school, pursue livelihoods and become leaders in their communities.",
  },
  {
    title: "Economic Strengthening",
    text: "We provide livelihoods training, small enterprise support and savings groups to help families build resilient incomes and reduce vulnerability.",
  },
];

const sharedValues = [
  {
    title: "Compassion",
    description: "Deep empathy and active care for those in need",
  },
  {
    title: "Integrity",
    description: "We are accountable, transparent and trustworthy",
  },
  {
    title: "Respect",
    description: "Treating every person with dignity and worth",
  },
  {
    title: "Service",
    description: "Practical help that meets real needs",
  },
  {
    title: "Partnership",
    description: "Working together with communities and local leaders",
  },
  {
    title: "Inclusivity",
    description: "Welcoming and serving people from all backgrounds",
  },
];

export default function AboutADTS() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="About ADTS Rwanda"
        subtitle="ADTS Rwanda is a locally-led non-governmental organisation working to protect children, strengthen families, and empower communities across Rwanda."
        image="/images/image_18.jpeg"
        imageAlt="ADTS Rwanda — community development and child protection"
      />

      {/* Main Content */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <p className="t-lead mx-auto mb-14 max-w-3xl text-center text-ink/85 text-pretty">
              ADTS Rwanda works with vulnerable children, youth and families to
              create safer, healthier and more resilient communities. We focus
              on child protection, education, livelihoods, and community-based
              prevention of gender-based violence — always partnering with local
              leaders and organisations to build long-term local capacity.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              {focusAreas.map(({ icon: Icon, title, text }) => (
                <div key={title} className="surface surface-hover p-8">
                  <div className="icon-badge mb-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="t-h4 mb-3 text-ink">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <SectionHeading title="Our Approach" />
            <div className="overflow-hidden rounded-2xl border border-border bg-white">
              {approach.map((item, i) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 border-b border-border p-7 last:border-b-0 sm:flex-row sm:gap-8 md:p-9"
                >
                  <span className="t-num text-gold-text sm:w-14">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="t-h4 text-ink">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <PhotoStrip
              className="mt-8"
              photos={[
                { src: "/images/community/community-15.jpeg", alt: "Teachers with young children in an early childhood classroom" },
                { src: "/images/community/community-10.jpeg", alt: "A woman in her cosmetics shop" },
                { src: "/images/community/community-04.jpeg", alt: "Young pupils in uniform lined up outside their school" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              title="Our Shared Values"
              intro="We are guided by values that reflect our commitment to dignity, partnership and lasting impact:"
            />
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
              {sharedValues.map((value) => (
                <div
                  key={value.title}
                  className="rounded-xl border-t-[3px] border-gold bg-sand p-7 text-center"
                >
                  <h3 className="t-h4 mb-2 text-ink">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/70">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Get Involved">
        You can partner with ADTS Rwanda by volunteering, supporting our
        programs, or referring families in need. Reach out to learn how to
        donate, volunteer, or collaborate — together we can strengthen
        communities across Rwanda.
      </CtaBand>
    </div>
  );
}
