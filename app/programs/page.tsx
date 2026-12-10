import { BookOpen, Heart, TrendingUp, Users, GraduationCap, FileText } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { PhotoStrip, type StripPhoto } from "@/components/site/photo-strip"

const programs: {
  icon: typeof BookOpen
  title: string
  stat?: string
  statLabel?: string
  overview: string
  activities: string[]
  photos?: StripPhoto[]
}[] = [
  {
    icon: BookOpen,
    title: "Training for Transformation",
    stat: "6,732",
    statLabel: "People Trained",
    overview:
      "Our Training for Transformation (TFT) program uses Paulo Freire-inspired participatory adult learning methods to build capacity among community mobilizers, trainers, and local leaders across the Great Lakes region.",
    activities: [
      "Self-discovery and leadership development workshops",
      "Gender equality and human rights training",
      "Community mobilization and facilitation skills",
      "Conflict transformation and strategic planning",
      "Critical thinking and social conscience building",
    ],
  },
  {
    icon: Heart,
    title: "Ending Domestic Violence",
    stat: "76,825",
    statLabel: "People Reached",
    overview:
      "Our EDV program works to prevent gender-based violence and transform family relationships through community mobilization, awareness campaigns, and psychosocial support services.",
    activities: [
      "Ending Domestic Violence Working Groups (EDVWGs) at grassroots level",
      "Family conflict transformation and counseling",
      "Legal marriage sensitization and human rights education",
      "GBV prevention awareness campaigns",
      "Psychosocial support for survivors",
    ],
  },
  {
    icon: TrendingUp,
    title: "Socio-Economic Empowerment",
    stat: "51,259",
    statLabel: "Members Created",
    overview:
      "We empower vulnerable women and communities through entrepreneurship training, cooperative formation, and financial literacy programs that promote savings and income-generating activities.",
    activities: [
      "Voluntary Savings and Loan Groups (VSLGs) formation",
      "Entrepreneurship and business skills training",
      "Cooperative development and management",
      "Financial literacy education",
      "Support for income-generating activities",
    ],
    photos: [
      { src: "/images/community/community-08.jpeg", alt: "A woman at her sewing machine in front of African print fabrics" },
      { src: "/images/community/community-13.jpeg", alt: "A woman at her stall selling handbags" },
      { src: "/images/community/community-14.jpeg", alt: "A woman tending her goats" },
    ],
  },
  {
    icon: Users,
    title: "Citizen Participation & Governance",
    stat: "8,720+",
    statLabel: "People Reached",
    overview:
      "This program strengthens democratic participation, good governance, and civic engagement through community dialogues, leadership training, and policy monitoring.",
    activities: [
      "Community dialogue and civic participation programs",
      "Leadership development for local leaders",
      "Policy monitoring and advocacy",
      "Unity and reconciliation initiatives",
      "Human Rights-Based Approaches to Programming (HRBAP)",
    ],
  },
  {
    icon: GraduationCap,
    title: "Teen Mothers Education & Support",
    stat: "600+",
    statLabel: "Teen Mothers Trained",
    overview:
      "Supporting adolescent mothers through vocational training, health education, and self-help groups to prevent child marriage and restore economic independence.",
    activities: [
      "Vocational training (tailoring, hairdressing, crafts)",
      "Sexual and reproductive health education",
      "Psychosocial support and counseling",
      "Self-help group formation and peer support",
      "Child marriage prevention awareness",
    ],
    photos: [
      { src: "/images/community/community-09.jpeg", alt: "A young woman sewing with a treadle machine in a tailoring workshop" },
      { src: "/images/community/community-19.jpeg", alt: "A hairdresser styling a client's hair in a salon", position: "center 35%" },
      { src: "/images/community/community-17.jpeg", alt: "A woman weaving baskets" },
    ],
  },
  {
    icon: FileText,
    title: "Research & Documentation",
    overview:
      "Our research and documentation efforts create evidence for programming and advocacy, ensuring continuous learning and improvement across all our initiatives.",
    activities: [
      "Monitoring and evaluation of program outcomes",
      "Case study development and documentation",
      "Impact assessment and reporting",
      "Knowledge management and sharing",
      "Policy influence and advocacy support",
    ],
  },
]

export default function ProgramsPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        title="OUR PROGRAMS"
        subtitle="Comprehensive initiatives driving social transformation and community empowerment"
        image="/images/image_14.jpeg"
        imageAlt="ADTS Rwanda programs"
      />

      {/* Programs Overview */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-6xl space-y-8">
            {programs.map(({ icon: Icon, title, stat, statLabel, overview, activities, photos }) => (
              <article
                key={title}
                className="grid overflow-hidden rounded-2xl border border-border bg-white md:grid-cols-12"
              >
                <div className="relative flex flex-col justify-between gap-8 bg-ink p-8 text-white md:col-span-4 md:p-10">
                  <div aria-hidden className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/10 blur-2xl" />
                  <div className="relative">
                    <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gold/15 text-gold">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="t-h2">
                      {title}
                    </h2>
                  </div>
                  {stat && (
                    <div className="relative border-t border-white/10 pt-6">
                      <div className="t-stat text-gold">{stat}</div>
                      <p className="mt-2 text-sm text-white/70">{statLabel}</p>
                    </div>
                  )}
                </div>
                <div className="p-8 md:col-span-8 md:p-10 lg:p-12">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-text">
                    Program Overview
                  </h3>
                  <p className="mb-8 text-[1.0625rem] leading-relaxed text-foreground/80">{overview}</p>
                  <h4 className="mb-4 font-semibold text-ink">Key Activities:</h4>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {activities.map((a) => (
                      <li key={a} className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground/75">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {a}
                      </li>
                    ))}
                  </ul>
                  {photos && <PhotoStrip photos={photos} className="mt-8" />}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
