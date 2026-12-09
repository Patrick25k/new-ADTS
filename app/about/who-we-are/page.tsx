import { Users, Target, Heart, Globe, Eye } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"

export default function WhoWeAre() {
  const programs = [
    {
      icon: Users,
      title: "Training for Transformation",
      description: "Capacity building for community mobilizers and leaders using participatory adult learning.",
      stats: "6,732 trained (2,682 men; 4,050 women)",
    },
    {
      icon: Heart,
      title: "Ending Domestic Violence",
      description: "Community mobilization, awareness, and psychosocial support to prevent GBV.",
      stats: "76,825 reached (40,130 women; 27,695 men)",
    },
    {
      icon: Target,
      title: "Socio-Economic Empowerment",
      description: "VSL groups, cooperatives, and entrepreneurship training for vulnerable women.",
      stats: "51,259 members (42,265 women; 8,994 men)",
    },
    {
      icon: Globe,
      title: "Civic Participation",
      description: "Leadership development, community dialogue, and policy monitoring.",
      stats: "8,720+ reached",
    },
  ]

  return (
    <div className="min-h-screen">
      <PageHero
        title="Who We Are & What We Do"
        subtitle="A Rwandan NGO working for social transformation, sustainable and equitable development since 1998"
        image="/images/image_31.jpeg"
        imageAlt="ADTS Rwanda community gathering"
      />

      {/* Mission & Vision */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:gap-8">
            <div className="relative overflow-hidden rounded-2xl bg-ink p-9 text-white md:p-12">
              <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-2xl" />
              <div className="relative">
                <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gold/15 text-gold">
                  <Eye className="h-6 w-6" />
                </div>
                <h2 className="t-h2 mb-4">Our Vision</h2>
                <p className="t-lead text-white/90 text-pretty">
                  ADTS envisages cohesive, just and prosperous world.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-sand p-9 md:p-12">
              <div className="icon-badge mb-8 h-12 w-12 bg-white">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="t-h2 mb-4 text-ink">Our Mission</h2>
              <p className="text-base leading-relaxed text-foreground/80 text-pretty md:text-[1.0625rem]">
                ADTS works for social transformation and sustainable development to contribute to
                the society where all members are active, cohesive andautonomous and actively
                participate in achieving a just and prosperous world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section bg-sand">
        <div className="site-container">
          <SectionHeading title="What We Do" />
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            {programs.map((program, index) => {
              const Icon = program.icon
              return (
                <div key={index} className="surface surface-hover flex flex-col p-8 md:p-9">
                  <div className="icon-badge mb-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="t-h3 mb-3 text-ink">{program.title}</h3>
                  <p className="mb-6 flex-1 leading-relaxed text-foreground/70">{program.description}</p>
                  <div className="border-t border-border pt-5 text-sm font-semibold text-primary">{program.stats}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Programs */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <SectionHeading title="Additional Programs" />
            <div className="grid gap-6 md:grid-cols-2">
              <div className="surface border-l-[3px] border-l-gold p-7">
                <h3 className="t-h4 mb-3 text-ink">Teen Mothers' Education & Support</h3>
                <p className="leading-relaxed text-foreground/70">
                  Vocational training, sexual reproductive health education, and self-help groups for adolescent
                  mothers. 300 teen mothers regrouped into 10 self-helping groups.
                </p>
              </div>
              <div className="surface border-l-[3px] border-l-gold p-7">
                <h3 className="t-h4 mb-3 text-ink">Research & Documentation</h3>
                <p className="leading-relaxed text-foreground/70">
                  Monitoring, evaluation, and documentation of program impact used for continuous learning and policy
                  influence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodologies */}
      <section className="section bg-ink text-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Our Approaches & Methodologies" tone="dark" />
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {[
                "Training for Transformation (TFT)",
                "Appreciative Inquiry (AI)",
                "Voluntary Savings & Loan (VSL)",
                "DELTA",
                "Community Score Cards (CSC)",
                "Human Rights-Based Approach (HRBAP)",
              ].map((method) => (
                <li
                  key={method}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4"
                >
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-gold" />
                  <p className="text-[15px] font-medium text-white/90">{method}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
