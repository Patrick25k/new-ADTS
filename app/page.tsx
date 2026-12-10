import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Heart, Users, TrendingUp, Award, BookOpen } from "lucide-react"
import { HeroSlider } from "@/components/hero-slider"
import { SectionHeading } from "@/components/site/section-heading"
import { StatRow } from "@/components/site/stat-row"
import { CtaBand } from "@/components/site/cta-band"

const coreValues = [
  {
    image: "/images/image_3.jpeg",
    alt: "Christ Centered",
    title: "Innovation",
    text: "We encourage creativity and use of new ideas and methods in all aspects of our work.",
    href: "/about",
  },
  {
    image: "/images/image_31.jpeg",
    alt: "Community Based",
    title: "Participation",
    text: "We value and promote participation in our processes and in communities where we work.",
    href: "/programs",
  },
  {
    image: "/images/image_25.jpeg",
    alt: "People Focused",
    title: "Solidarity",
    text: "We value and promote solidarity to reach equality, inclusion and social justice in cooperation with others in all aspects of our work",
    href: "/programs",
  },
]

const programs = [
  {
    icon: BookOpen,
    title: "Training for Transformation",
    text: "Capacity building for trainers and community mobilizers through participatory adult learning.",
  },
  {
    icon: Heart,
    title: "Ending Domestic Violence",
    text: "Community mobilization, awareness, and counseling to prevent gender-based violence.",
  },
  {
    icon: TrendingUp,
    title: "Socio-Economic Empowerment",
    text: "Entrepreneurship training, cooperatives, and savings groups for vulnerable women.",
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSlider />

      {/* Who We Are Section */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <span className="rule-gold mb-5" aria-hidden />
              <h2 className="t-h2 text-ink">
                WHO WE ARE
              </h2>
              <p className="body-copy mt-6">
                The <strong className="font-semibold text-ink">Association pour le Développement et la Transformation Sociale (ADTS)</strong> is a <strong className="font-semibold text-ink">Non Gouvernemental Organisation (NGO)</strong>, categorized as a <strong className="font-semibold text-ink">public interests' organization</strong>. It was established on April 1st, 1998 by a group of 18 people comprised of individuals, professionals and trainers of adult learning methodology known at that time on the name of <strong className="font-semibold text-ink">Development Education and Leadership Teams in Action (DELTA)</strong>, with a passion of contributing to social cohesion, peace building through trust building among Rwandans, unity and reconciliation, social justice, effective leadership self-reliance, social transformation and sustainable development.
              </p>
              <Link href="/about" className="btn btn-primary mt-8">
                Read More<ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl border-2 border-gold/70 sm:block"
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(11,28,48,0.5)]">
                  <Image
                    src="/images/image_18.jpeg"
                    alt="ADTS Rwanda — community development and child protection"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section bg-sand">
        <div className="site-container">
          <SectionHeading title="OUR CORE VALUES" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {coreValues.map((value) => (
              <article
                key={value.title}
                className="surface surface-hover group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={value.image}
                    alt={value.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="t-h3 text-ink">{value.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{value.text}</p>
                  <Link href={value.href} className="link-arrow mt-6">
                    Read More <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/community/community-16.jpeg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/80" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-0 -z-10 h-[480px] w-[480px] rounded-full bg-primary/40 blur-3xl"
        />
        <div className="site-container section">
          <SectionHeading title="OUR IMPACT" tone="dark" />
          <StatRow
            tone="dark"
            items={[
              { icon: <Award className="h-7 w-7" />, value: "28", label: "Years of Service" },
              { icon: <Users className="h-7 w-7" />, value: "140K+", label: "People Reached" },
              { icon: <TrendingUp className="h-7 w-7" />, value: "86K+", label: "Women Empowered" },
              { icon: <BookOpen className="h-7 w-7" />, value: "600+", label: "Teen Mothers Trained" },
            ]}
          />
        </div>
      </section>

      {/* Programs Preview */}
      <section className="section bg-white">
        <div className="site-container">
          <SectionHeading
            title="WHAT WE DO"
            intro="We work across multiple programs to create lasting change in communities"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {programs.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="surface surface-hover relative flex flex-col p-8"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-gold"
                />
                <div className="icon-badge mb-6">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="t-h3 text-ink">{title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{text}</p>
                <Link href="/programs" className="link-arrow mt-6">
                  Learn More <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/programs" className="btn btn-primary">
              View All Programs <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <CtaBand
        title="GET INVOLVED"
        actions={
          <>
            <Link href="/get-involved" className="btn btn-gold">
              Volunteer Now
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Contact Us
            </Link>
          </>
        }
      >
        Join us in transforming lives and empowering communities across Rwanda
      </CtaBand>
    </div>
  )
}
