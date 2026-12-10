import Link from "next/link";
import { Shield, Heart, Users, BookOpen, Home, Utensils, Quote } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { PhotoStrip } from "@/components/site/photo-strip";
import Image from "next/image";
import { CtaBand } from "@/components/site/cta-band";

export default function ProtectAChild() {
  const protectionAreas = [
    {
      icon: Shield,
      title: "Protection from Violence",
      description:
        "Through our EDV programs, we create safe environments for children by transforming family dynamics and preventing domestic violence.",
    },
    {
      icon: BookOpen,
      title: "Education & Skills",
      description:
        "We provide educational support, vocational training, and life skills to equip children and youth for a successful future.",
    },
    {
      icon: Utensils,
      title: "Nutrition & Health",
      description:
        "We support families to provide adequate nutrition and healthcare for their children through economic empowerment programs.",
    },
    {
      icon: Home,
      title: "Stable Families",
      description:
        "We strengthen families through counseling, conflict resolution, and economic support so children can grow up in loving, stable homes.",
    },
    {
      icon: Heart,
      title: "Psychosocial Support",
      description:
        "We provide counseling and emotional support for children and families affected by trauma, violence, or poverty.",
    },
    {
      icon: Users,
      title: "Community Protection",
      description:
        "We mobilize communities to create protective environments where children's rights are respected and upheld.",
    },
  ];

  const childPrograms = [
    {
      title: "Ending Domestic Violence",
      text: "Our EDV programs directly protect children by preventing domestic violence in their homes. We work with parents to transform harmful behaviors, resolve conflicts peacefully, and create loving family environments.",
      stat: "76,825+ people reached, countless children protected",
    },
    {
      title: "Teen Mothers' Support",
      text: "We support teen mothers with vocational training, education, and psychosocial support so they can provide for their children and break the cycle of poverty. We also work to prevent child marriage and early pregnancy.",
      stat: "600+ teen mothers trained, protecting their children's futures",
    },
    {
      title: "Socio-Economic Empowerment",
      text: "When we empower mothers economically through VSL groups and cooperatives, children benefit directly. Families can afford school fees, healthcare, nutritious food, and safe housing.",
      stat: "51,259 VSL members (42,265 women) supporting their children",
    },
    {
      title: "Community Mobilization",
      text: "We train community mobilizers to recognize and respond to child protection issues, advocate for children's rights, and create community-level child protection mechanisms.",
      stat: "6,732 trained mobilizers protecting children in their communities",
    },
  ];

  const stories = [
    {
      quote:
        "\"Before ADTS, my children witnessed violence every day. Now our home is peaceful. My husband and I resolve conflicts calmly, and our children are thriving in school. The EDV working group saved our family.\"",
      by: "— Mother of three, EDV program beneficiary",
    },
    {
      quote:
        "\"As a teen mother, I thought my life was over. But ADTS gave me vocational training and hope. Now I can provide for my child, and I'm teaching other young mothers to do the same.\"",
      by: "— Teen mother, vocational training graduate",
    },
    {
      quote:
        "\"Through the VSL group, I saved enough money to pay school fees for all my children. They no longer have to drop out. Education is their path out of poverty.\"",
      by: "— VSL group member and mother of five",
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Protect a Child"
        subtitle="Help us create safe, nurturing environments where every child can thrive"
        image="/images/image6.jpg"
        imageAlt="Children learning in Rwanda"
        imagePosition="center 30%"
      />

      {/* Introduction */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading title="Every Child Deserves Protection" className="mb-8" />
            <p className="t-lead mb-6 text-ink/85 text-pretty">
              Children are the most vulnerable members of our society. When
              families are trapped in poverty, violence, or instability,
              children suffer the most. At ADTS Rwanda, we believe every child
              deserves to grow up safe, loved, educated, and empowered.
            </p>
            <p className="text-base leading-relaxed text-foreground/75 text-pretty md:text-[1.0625rem]">
              Our child protection approach is holistic—we don't just address
              symptoms, we transform the root causes by strengthening families,
              empowering parents, preventing violence, and mobilizing
              communities to create protective environments.
            </p>
          </div>
          <PhotoStrip
            className="mx-auto mt-12 max-w-5xl"
            photos={[
              { src: "/images/community/community-01.jpeg", alt: "Two young pupils in school uniform on a village path" },
              { src: "/images/community/community-05.jpeg", alt: "A community worker visiting a mother and her children at home" },
              { src: "/images/community/community-06.jpeg", alt: "Young children washing their hands" },
            ]}
          />
        </div>
      </section>

      {/* How We Protect Children */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-6xl">
            <SectionHeading title="How We Protect Children" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {protectionAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <div key={index} className="surface surface-hover p-7">
                    <div className="icon-badge mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="t-h4 mb-3 text-ink">{area.title}</h3>
                    <p className="leading-relaxed text-foreground/70">{area.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Protecting Children */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Our Child Protection Programs" />
            <div className="grid gap-6 md:grid-cols-2">
              {childPrograms.map((p) => (
                <div key={p.title} className="surface flex flex-col p-8">
                  <h3 className="t-h3 mb-3 text-primary">
                    {p.title}
                  </h3>
                  <p className="mb-6 flex-1 leading-relaxed text-foreground/70">{p.text}</p>
                  <div className="border-t border-border pt-5 text-sm font-semibold text-ink">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gold align-middle" aria-hidden />
                    {p.stat}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="section relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/community/community-22.jpeg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/85" />
        <div className="site-container">
          <div className="mx-auto max-w-6xl">
            <SectionHeading title="Stories of Protection" tone="dark" />
            <div className="grid gap-6 md:grid-cols-3">
              {stories.map((s) => (
                <figure
                  key={s.by}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-8"
                >
                  <Quote className="mb-5 h-7 w-7 text-gold" aria-hidden />
                  <blockquote className="t-quote mb-6 flex-1 italic text-white/90">
                    {s.quote}
                  </blockquote>
                  <figcaption className="text-sm font-semibold text-white/70">{s.by}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How to Help */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl text-center">
            <SectionHeading
              title="How You Can Help Protect Children"
              intro="Your support can transform the life of a child. Whether through donations, volunteering, or partnership, you can help us create safe, nurturing environments where every child can thrive."
            />
            <div className="grid gap-6 text-left md:grid-cols-3">
              {[
                {
                  t: "Donate",
                  d: "Your financial support funds programs that directly protect and empower children and families.",
                },
                {
                  t: "Volunteer",
                  d: "Use your skills and time to support our child protection and family empowerment programs.",
                },
                {
                  t: "Partner",
                  d: "Organizations can partner with us to scale child protection initiatives across Rwanda.",
                },
              ].map((h) => (
                <div key={h.t} className="rounded-xl border-t-[3px] border-gold bg-sand p-7">
                  <h3 className="t-h4 mb-3 text-ink">{h.t}</h3>
                  <p className="leading-relaxed text-foreground/70">{h.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Join Us in Protecting Children"
        tone="blue"
        actions={
          <>
            <Link href="/contact" className="btn btn-gold">
              Get Involved
            </Link>
            <a href="mailto:rwandaadts@gmail.com" className="btn btn-outline-light">
              Contact Us
            </a>
          </>
        }
      >
        Every child deserves a safe, loving environment to grow and
        thrive. Together, we can make that a reality for thousands of
        children across Rwanda.
      </CtaBand>
    </div>
  );
}
