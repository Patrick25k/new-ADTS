import { Target, Eye, Lightbulb, Shield, Users, Handshake, Heart, Briefcase } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "We encourage creativity and use of new ideas and methods in all aspects of our work.",
  },
  {
    icon: Shield,
    title: "Integrity",
    text: "We attach a great value to the quality of being honest and have strong principles that promote integrity in all aspects of our work.",
  },
  {
    icon: Users,
    title: "Self-reliance",
    text: "We attach great value to self-reliance to promote the habit of independence and interdependence.",
  },
  {
    icon: Handshake,
    title: "Mutual Respect",
    text: "We attach great value to mutual respect among our staff, membership and partners.",
  },
  {
    icon: Users,
    title: "Participation",
    text: "We value and promote participation in our processes and in communities where we work.",
  },
  {
    icon: Heart,
    title: "Solidarity",
    text: "We value and promote solidarity to reach equality, inclusion and social justice in cooperation with others in all aspects of our work.",
  },
  {
    icon: Briefcase,
    title: "Credibility",
    text: "We strive to be a credible, being believable and trusted organization in the eyes of our members, partners, communities and the society in general.",
  },
]

const governance = [
  {
    title: "General Assembly",
    text: (
      <>
        Our supreme authority, composed of 32 members who guide the strategic direction of the
        organization.
      </>
    ),
  },
  {
    title: "National Coordination",
    text: <>Facilitates day-to-day management and coordinates programs across all regions.</>,
  },
  {
    title: "Field-Level Structures",
    text: (
      <>
        Ending Domestic Violence Working Groups (EDV WGs) and gender focal points operate at the
        grassroots level, ensuring direct community engagement and impact.
      </>
    ),
  },
]

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        title="ABOUT US"
        subtitle="Learn about our journey, mission, and commitment to transforming communities"
        image="/images/image_10.jpeg"
        imageAlt="ADTS Rwanda community"
      />

      {/* Who We Are */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl">
            <SectionHeading title="WHO WE ARE" align="left" className="mb-8 md:mb-10" />
            <p className="body-copy">
              The <strong className="font-semibold text-ink">Association pour le Développement et la Transformation Sociale (ADTS)</strong> is a <strong className="font-semibold text-ink">Non Governmental Organisation (NGO)</strong>, categorized as a <strong className="font-semibold text-ink">public interests' organization</strong>. It was established on April 1st, 1998 by a group of 18 people comprised of individuals, professionals and trainers of adult learning methodology known at that time on the name of <strong className="font-semibold text-ink">Development Education and Leadership Teams in Action (DELTA)</strong>, with a passion of contributing to social cohesion, peace building through trust building among Rwandans, unity and reconciliation, social justice, effective leadership self-reliance, social transformation and sustainable development. Association pour le Development et la Transformation Sociale (ADTS) was granted <strong className="font-semibold text-ink">Legal Personality No. 04/2012 of 17 February 2012</strong> by the Government of Rwanda, recognizing it as a national non-governmental organization. Through a thorough assessment and evaluation of its activities and reports, and after having complied with the requirements of <strong className="font-semibold text-ink">Law No. 058/2024 of 20 June 2024</strong> governing the organization and functioning of national non-governmental organizations in Rwanda, it was granted a <strong className="font-semibold text-ink">Certificate of Compliance by the Rwanda Governance Board on February 24th, 2026</strong>.
            </p>

            <div className="mt-12 rounded-2xl border border-border bg-sand p-7 md:p-10">
              <h3 className="t-h3 text-ink">
                The creation of ADTS was mainly motivated by the following reasons:
              </h3>

              <ol className="mt-8 space-y-6">
                {[
                  "The context of after Genocide against Tutsi in 1994 where there was a huge need of rebuilding trust, social cohesion, unity and reconciliation.",
                  "A need for mind set and behavior change to be able to promote sustainable development, social transformation, human rights protection, peace, leadership, good governance and gender equality.",
                  "A need for critical thinking and consciousness of community members, groups, organizations and society for a better and justice world.",
                ].map((reason, i) => (
                  <li key={i} className="flex items-start gap-5">
                    <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-base text-ink">
                      {i + 1}
                    </span>
                    <p className="pt-1 text-[1.0625rem] leading-relaxed text-foreground/85">{reason}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            <div className="relative overflow-hidden rounded-2xl bg-ink p-9 text-white md:p-12">
              <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-2xl" />
              <div className="relative">
                <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gold/15 text-gold">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="t-h2">Our Vision</h3>
                <p className="t-lead mt-5 text-white/90">
                  ADTS envisages cohesive, just and prosperous world.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-9 md:p-12">
              <div className="icon-badge mb-8 h-12 w-12">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="t-h2 text-ink">Our Mission</h3>
              <p className="mt-5 text-base leading-relaxed text-foreground/80 md:text-[1.0625rem]">
                ADTS works for social transformation and sustainable development to contribute to
                the society where all members are active, cohesive andautonomous and actively
                participate in achieving a just and prosperous world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="site-container">
          <SectionHeading title="OUR VALUES" />

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {values.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className={`surface surface-hover p-7 ${i === values.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="icon-badge">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="t-h4 text-ink">{title}</h3>
                </div>
                <p className="leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <SectionHeading title="GOVERNANCE & STRUCTURE" />
            <div className="overflow-hidden rounded-2xl border border-border bg-white">
              {governance.map((item, i) => (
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
          </div>
        </div>
      </section>
    </div>
  )
}
