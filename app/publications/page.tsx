import { FileText, Briefcase, BarChart3, ArrowRight } from "lucide-react"
import Link from "next/link"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { StatRow } from "@/components/site/stat-row"

const categories = [
  {
    href: "/publications/tender",
    icon: FileText,
    title: "Tenders",
    text: "View current procurement opportunities and tender announcements from ADTS Rwanda.",
    cta: "View Tenders",
  },
  {
    href: "/publications/jobs",
    icon: Briefcase,
    title: "Jobs",
    text: "Explore career opportunities and join our team in transforming lives across Rwanda.",
    cta: "View Jobs",
  },
  {
    href: "/publications/reports",
    icon: BarChart3,
    title: "Reports",
    text: "Access our annual reports, program evaluations, and research documentation.",
    cta: "View Reports",
  },
]

export default function Publications() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Publications"
        subtitle="Access our reports, tenders, and career opportunities"
      />

      {/* Publications Categories */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3 lg:gap-8">
            {categories.map(({ href, icon: Icon, title, text, cta }) => (
              <Link
                key={href}
                href={href}
                className="surface surface-hover group relative flex flex-col p-8 md:p-9"
              >
                <span aria-hidden className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-gold" />
                <div className="icon-badge mb-7 h-12 w-12 transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="t-h3 mb-3 text-ink">{title}</h2>
                <p className="mb-7 flex-1 leading-relaxed text-foreground/70">{text}</p>
                <span className="link-arrow">
                  {cta} <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Our Publications */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              title="Transparency & Accountability"
              intro="At ADTS Rwanda, we are committed to transparency and accountability in all our operations. Our publications section provides access to key organizational documents, opportunities, and impact reports."
            />
            <StatRow
              className="border border-border"
              items={[
                { value: "28", label: "Years of Documented Impact" },
                { value: "100%", label: "Transparent Reporting" },
                { value: "RGB", label: "Compliant & Registered" },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
