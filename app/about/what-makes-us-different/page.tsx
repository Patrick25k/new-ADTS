import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { StatRow } from "@/components/site/stat-row"

export default function WhatMakesUsDifferent() {
  const differentiators = [
    {
      title: "Training for Transformation Approach",
      description:
        "We use Paulo Freire-inspired participatory adult learning methodologies that empower communities to discover their own solutions and drive their own development.",
    },
    {
      title: "Community-Driven Solutions",
      description:
        "Rather than imposing external solutions, we facilitate community organizing and critical thinking, enabling grassroots leaders to identify and address their own challenges.",
    },
    {
      title: "Holistic Integration",
      description:
        "We integrate multiple approaches: Training for Transformation (TFT), Appreciative Inquiry (AI), Voluntary Savings & Loan (VSL), DELTA, Community Score Cards, and Human Rights-Based Approaches.",
    },
    {
      title: "Focus on Root Causes",
      description:
        "We address the underlying causes of poverty and violence—mindset, behavior, social norms, and power dynamics—not just symptoms.",
    },
    {
      title: "Gender Equality at the Core",
      description:
        "Gender equality and women's empowerment are central to all our programs, with dedicated structures like Ending Domestic Violence Working Groups and gender focal points.",
    },
    {
      title: "Proven Track Record",
      description:
        "Over 28 years of continuous service, we've reached 140,000+ people, empowered 86,000+ women, and created lasting transformation in families and communities.",
    },
    {
      title: "Strong Partnerships",
      description:
        "We collaborate with leading international organizations including Trocaire, Norwegian People's Aid, CARE International, World Bank, and UNICEF.",
    },
    {
      title: "Evidence-Based Programming",
      description:
        "We document outcomes rigorously, creating evidence for programming and advocacy, and continuously learning from our work to improve impact.",
    },
  ]

  return (
    <div className="min-h-screen">
      <PageHero
        title="What Makes Us Different?"
        subtitle="ADTS Rwanda stands apart through our unique combination of proven methodologies, community-driven approaches, and unwavering commitment to sustainable transformation."
        image="/images/image_29.jpeg"
        imageAlt="ADTS Rwanda community diversity"
      />

      {/* Differentiators Grid */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
            {differentiators.map((item, index) => (
              <div key={index} className="flex gap-6 bg-white p-8 md:p-10">
                <span className="t-h4 text-gold-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="t-h4 mb-3 text-ink">{item.title}</h3>
                  <p className="leading-relaxed text-foreground/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <SectionHeading title="Our Core Values" />
            <ul className="flex flex-wrap justify-center gap-3">
              {[
                "Innovation",
                "Integrity",
                "Self-reliance",
                "Mutual respect",
                "Participation",
                "Solidarity",
                "Credibility",
              ].map((value) => (
                <li
                  key={value}
                  className="rounded-full border border-border bg-white px-6 py-3"
                >
                  <h3 className="t-h4 text-ink">{value}</h3>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Impact Statement */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              title="Transforming Lives Since 1998"
              intro="What truly sets us apart is our deep commitment to walking alongside communities in their journey toward self-reliance and dignity. We don't just deliver programs—we facilitate transformation from within, ensuring that change is sustainable, community-owned, and rooted in local wisdom and strength."
            />
            <StatRow
              className="border border-border"
              items={[
                { value: "28", label: "Years of Service" },
                { value: "140K+", label: "People Reached" },
                { value: "86K+", label: "Women Empowered" },
                { value: "600+", label: "Teen Mothers Trained" },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
