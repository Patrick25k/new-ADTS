import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaBand } from "@/components/site/cta-band";

const needs = [
  {
    title: "Social Cohesion & Unity",
    text: "Rebuilding trust, fostering reconciliation, and creating cohesive communities where all members can live together in peace and mutual respect.",
  },
  {
    title: "Mindset & Behavior Change",
    text: "Transforming harmful attitudes, beliefs, and behaviors that perpetuate violence, inequality, and poverty through critical consciousness and education.",
  },
  {
    title: "Gender Equality & Women's Rights",
    text: "Addressing the root causes of gender-based violence and empowering women to claim their rights, dignity, and economic independence.",
  },
  {
    title: "Economic Empowerment",
    text: "Breaking the cycle of poverty through savings groups, cooperatives, entrepreneurship training, and income-generating activities.",
  },
  {
    title: "Civic Participation & Governance",
    text: "Strengthening democracy, human rights, leadership, and active citizenship so communities can hold institutions accountable and shape their own futures.",
  },
  {
    title: "Family Transformation",
    text: "Preventing domestic violence, promoting peaceful families, and ensuring children grow up in safe, nurturing environments.",
  },
];

export default function WhyWeExist() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Why We Exist"
        subtitle="Born from the ashes of tragedy, driven by hope for transformation"
        image="/images/image_23.jpeg"
        imageAlt="Women empowerment in Rwanda"
      />

      {/* Context Section */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl">
            <SectionHeading title="Our Origin Story" align="left" className="mb-8 md:mb-10" />
            <div className="space-y-6">
              <p className="body-copy">
                The{" "}
                <strong className="font-semibold text-ink">
                  Association pour le Développement et la Transformation Sociale
                  (ADTS)
                </strong>{" "}
                is a <strong className="font-semibold text-ink">Non Governmental Organisation (NGO)</strong>,
                categorized as a <strong className="font-semibold text-ink">public interests' organization</strong>
                . It was established on April 1st, 1998 by a group of 18 people
                comprised of individuals, professionals and trainers of adult
                learning methodology known at that time on the name of{" "}
                <strong className="font-semibold text-ink">
                  Development Education and Leadership Teams in Action (DELTA)
                </strong>
                , with a passion of contributing to social cohesion, peace
                building through trust building among Rwandans, unity and
                reconciliation, social justice, effective leadership
                self-reliance, social transformation and sustainable
                development. Association pour le Development et la
                Transformation Sociale (ADTS) was granted{" "}
                <strong className="font-semibold text-ink">
                  Legal Personality No. 04/2012 of 17 February 2012
                </strong>{" "}
                by the Government of Rwanda, recognizing it as a national
                non-governmental organization. Through a thorough assessment and
                evaluation of its activities and reports, and after having
                complied with the requirements of{" "}
                <strong className="font-semibold text-ink">Law No. 058/2024 of 20 June 2024</strong> governing the
                organization and functioning of national non-governmental
                organizations in Rwanda, it was granted a{" "}
                <strong className="font-semibold text-ink">
                  Certificate of Compliance by the Rwanda Governance Board on
                  February 24th, 2026
                </strong>
                .
              </p>
              <p className="body-copy">
                The creation of ADTS was mainly motivated by the following
                reasons: the context of after the Genocide against Tutsi in 1994
                where there was a huge need of rebuilding trust, social
                cohesion, unity and reconciliation; a need for mindset and
                behavior change to be able to promote sustainable development,
                social transformation, human rights protection, peace,
                leadership, good governance and gender equality; and a need for
                critical thinking and consciousness of community members,
                groups, organizations and society for a better and just world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Needs Section */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-6xl">
            <SectionHeading title="The Critical Needs We Address" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {needs.map((n) => (
                <div key={n.title} className="surface surface-hover relative p-7">
                  <span aria-hidden className="absolute inset-x-7 top-0 h-[3px] rounded-b-full bg-gold" />
                  <h3 className="t-h4 mb-3 text-primary">
                    {n.title}
                  </h3>
                  <p className="leading-relaxed text-foreground/70">{n.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Purpose */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading title="Our Fundamental Purpose" className="mb-10" />
            <p className="t-lead mb-8 text-ink text-pretty">
              We exist because we believe that every person—regardless of their
              past, their gender, their economic status—has inherent dignity and
              the capacity to transform their own life and community.
            </p>
            <p className="mb-6 text-base leading-relaxed text-foreground/70 text-pretty md:text-[1.0625rem]">
              We exist because top-down development doesn't work. Sustainable
              change must come from within communities, driven by their own
              critical consciousness, collective action, and self-reliance.
            </p>
            <p className="text-base leading-relaxed text-foreground/70 text-pretty md:text-[1.0625rem]">
              We exist to facilitate that transformation—not to impose
              solutions, but to walk alongside communities as they discover
              their own power, wisdom, and agency to create a just and
              prosperous world.
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Join Us in This Mission" tone="blue">
        For over 28 years, we've been transforming lives and empowering
        communities. But there is still much work to be done. Together, we
        can create a Rwanda where every person thrives.
      </CtaBand>
    </div>
  );
}
