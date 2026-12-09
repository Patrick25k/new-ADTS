import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { CtaBand } from "@/components/site/cta-band"

export default function HistoricalBackground() {
  const timeline = [
    {
      year: "1994",
      title: "The Genocide Against the Tutsi",
      description:
        "Rwanda experienced one of the darkest chapters in human history. The genocide left the nation devastated, with shattered communities, broken families, and deep trauma.",
    },
    {
      year: "1998",
      title: "ADTS Founded",
      description:
        "In response to the profound post-genocide needs, ADTS was established by visionary leaders committed to social transformation, reconciliation, and community healing.",
    },
    {
      year: "2003",
      title: "Legal Recognition",
      description:
        "ADTS received official legal personality (No. 092/11) from the Rwandan Government, formalizing our status as a registered non-governmental organization.",
    },
    {
      year: "1998-2005",
      title: "Early Programs & Partnerships",
      description:
        "Began Training for Transformation programs with support from Trocaire. Focused on peace-building, unity, reconciliation, and community mobilization in post-genocide Rwanda.",
    },
    {
      year: "2006-2012",
      title: "Expansion of Programs",
      description:
        "Launched Ending Domestic Violence initiatives, established gender focal points, and began socio-economic empowerment programs including VSL groups and cooperatives.",
    },
    {
      year: "2013-2018",
      title: "Scaling Impact",
      description:
        "Expanded partnerships with Norwegian People's Aid, CARE International, World Bank, and UNICEF. Reached tens of thousands with integrated programs addressing GBV, poverty, and governance.",
    },
    {
      year: "2019-Present",
      title: "Deepening Transformation",
      description:
        "Continued growth and impact with teen mothers' programs, policy monitoring, research and documentation, and regional Training for Transformation across the Great Lakes region.",
    },
    {
      year: "2024",
      title: "28 Years of Service",
      description:
        "ADTS has now reached over 140,000 people, empowered 86,000+ women, trained thousands of community mobilizers, and created lasting transformation in families and communities across Rwanda.",
    },
  ]

  return (
    <div className="min-h-screen">
      <PageHero
        title="Historical Background"
        subtitle="From the ashes of tragedy to a beacon of hope and transformation"
        image="/images/image1a.jpeg"
        imageAlt="ADTS Rwanda historical journey"
      />

      {/* Context */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl space-y-6">
            <p className="body-copy">
                The <strong className="font-semibold text-ink">Association pour le Développement et la Transformation Sociale (ADTS)</strong> is a <strong className="font-semibold text-ink">Non Governmental Organisation (NGO)</strong>, categorized as a <strong className="font-semibold text-ink">public interests' organization</strong>. It was established on April 1st, 1998 by a group of 18 people comprised of individuals, professionals and trainers of adult learning methodology known at that time on the name of <strong className="font-semibold text-ink">Development Education and Leadership Teams in Action (DELTA)</strong>, with a passion of contributing to social cohesion, peace building through trust building among Rwandans, unity and reconciliation, social justice, effective leadership self-reliance, social transformation and sustainable development. Association pour le Development et la Transformation Sociale (ADTS) was granted <strong className="font-semibold text-ink">Legal Personality No. 04/2012 of 17 February 2012</strong> by the Government of Rwanda, recognizing it as a national non-governmental organization. Through a thorough assessment and evaluation of its activities and reports, and after having complied with the requirements of <strong className="font-semibold text-ink">Law No. 058/2024 of 20 June 2024</strong> governing the organization and functioning of national non-governmental organizations in Rwanda, it was granted a <strong className="font-semibold text-ink">Certificate of Compliance by the Rwanda Governance Board on February 24th, 2026</strong>.
              </p>
              <p className="body-copy">
                The creation of ADTS was mainly motivated by the following reasons: the context of after the Genocide against Tutsi in 1994 where there was a huge need of rebuilding trust, social cohesion, unity and reconciliation; a need for mindset and behavior change to be able to promote sustainable development, social transformation, human rights protection, peace, leadership, good governance and gender equality; and a need for critical thinking and consciousness of community members, groups, organizations and society for a better and just world.
              </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <SectionHeading title="Our Journey" />
            <ol className="relative">
              <span
                aria-hidden
                className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-gold via-primary/40 to-primary/10 md:left-[151px]"
              />
              {timeline.map((item, index) => (
                <li
                  key={index}
                  className="relative grid gap-2 pb-10 pl-9 last:pb-0 md:grid-cols-[128px_1fr] md:gap-12 md:pl-0"
                >
                  <div className="font-display pt-0.5 text-lg text-gold-text md:text-right">
                    {item.year}
                  </div>
                  <span
                    aria-hidden
                    className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-white bg-gold shadow-[0_0_0_1px_rgba(245,169,10,0.6)] md:left-[144px]"
                  />
                  <div className="surface p-6 md:p-7">
                    <h3 className="t-h4 mb-2 text-ink">{item.title}</h3>
                    <p className="leading-relaxed text-foreground/70">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Legal Status */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Legal Status & Compliance" align="left" />
            <div className="grid gap-6 md:grid-cols-3">
              <div className="surface p-7">
                <h3 className="t-h4 mb-4 text-ink">Registration</h3>
                <div className="space-y-3 text-foreground/75">
                  <p>
                    <strong className="text-ink">Founded:</strong> 1998
                  </p>
                  <p>
                    <strong className="text-ink">Legal Personality:</strong> No. 092/11 (2003)
                  </p>
                  <p>
                    <strong className="text-ink">Registered with:</strong> Rwanda Governance Board (RGB)
                  </p>
                </div>
              </div>
              <div className="surface p-7">
                <h3 className="t-h4 mb-4 text-ink">Compliance</h3>
                <p className="leading-relaxed text-foreground/75">
                  ADTS operates in full compliance with Rwanda Governance Board (RGB) requirements and law number
                  04/2012 of 17/02/2012 governing non-governmental organizations in Rwanda.
                </p>
              </div>
              <div className="surface p-7">
                <h3 className="t-h4 mb-4 text-ink">Compliance</h3>
                <p className="leading-relaxed text-foreground/75">
                  ADTS operates in full compliance with Rwanda Governance Board (RGB) requirements and Law No 058/2024
                  of 20 June 2024 governing non-governmental organizations in Rwanda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Looking Forward">
        As we reflect on over two decades of service, we remain committed to our founding vision: a society where
        all members are active, cohesive, and autonomous, participating in achieving a just and prosperous world.
        The journey continues, and we invite you to be part of this transformation.
      </CtaBand>
    </div>
  )
}
