"use client"

import { useState, useEffect } from "react"
import { Heart, TrendingUp, Users, Home, ChevronDown } from "lucide-react"
import Link from "next/link"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { StatRow } from "@/components/site/stat-row"
import { CtaBand } from "@/components/site/cta-band"

interface StoryItem {
  icon: typeof Heart
  title: string
  category: string
  excerpt: string
  story: string
  impact: string
  image?: string
  videoUrl?: string
}

const staticStories: StoryItem[] = [
  {
    icon: Heart,
    title: "From Violence to Peace: A Family Transformed",
    category: "Ending Domestic Violence",
    excerpt:
      "After years of domestic violence, our family was broken. My husband would come home drunk and beat me in front of our children. I felt hopeless and trapped.",
    story:
      "Everything changed when the EDV working group came to our community. They invited my husband to a training session. At first, he refused, but eventually he went. What he learned there transformed him completely. He stopped drinking, stopped the violence, and started treating me with respect. Our field officer visited us regularly, providing counseling and support. Today, our home is peaceful. My children no longer live in fear. My husband and I work together to provide for our family. The EDV program didn't just save our marriage—it saved our children's future.",
    impact: "Family restored, children protected, community inspired",
  },
  {
    icon: TrendingUp,
    title: "From Poverty to Prosperity: A Mother's Journey",
    category: "Socio-Economic Empowerment",
    excerpt:
      "I was one of the poorest women in my village. I couldn't afford to send my children to school or put food on the table. I felt like a failure as a mother.",
    story:
      "ADTS introduced me to a Voluntary Savings and Loan group. At first, I didn't believe I could save anything—I had nothing. But the group taught me financial literacy and encouraged me to start small. I began saving just 100 Rwandan francs per week. After six months, I had enough to start a small business selling vegetables at the market. My business grew. I saved more, borrowed from the group, and expanded. Today, I employ two other women, all my children are in school, and I've built a new house for my family. I'm no longer the poorest woman in my village—I'm a role model for other women.",
    impact: "Business established, children educated, two jobs created",
  },
  {
    icon: Users,
    title: "Teen Mother Finds Hope and Purpose",
    category: "Teen Mothers' Support",
    excerpt:
      "I became pregnant at 16. My family rejected me, the father of my child abandoned me, and I dropped out of school. I thought my life was over.",
    story:
      "ADTS found me when I was at my lowest point. They invited me to join a teen mothers' support group. For the first time since my pregnancy, I didn't feel alone. The group provided psychosocial counseling that helped me heal from the trauma and shame. ADTS enrolled me in vocational training—I learned tailoring and hairdressing. They also taught us about sexual and reproductive health so we could make better choices in the future. After completing the training, ADTS helped me get a sewing machine. I started my own tailoring business from home. Now I can provide for my child, and I'm teaching other young mothers in my community. ADTS didn't just give me skills—they gave me back my dignity and hope.",
    impact: "Business started, child supported, hope restored",
  },
  {
    icon: Home,
    title: "Community Mobilizer Transforms His Village",
    category: "Training for Transformation",
    excerpt:
      "I attended the Training for Transformation program not knowing it would change my entire life and my community.",
    story:
      "The TFT methodology opened my eyes to the root causes of poverty and violence in my community. I learned about critical consciousness, participatory leadership, and community organizing. I realized that we didn't need to wait for outside help—we had the power to transform our own community. I returned to my village and began organizing community dialogues. We identified our biggest challenges: domestic violence, lack of clean water, and youth unemployment. We formed action groups to address each issue. I facilitated trainings on gender equality and conflict resolution. We mobilized resources to build a community water point. We started a youth cooperative for income-generating activities. Today, domestic violence has decreased significantly in our village. Young people have jobs. Families have access to clean water. And I've trained 50 other community members to become mobilizers. The transformation I've witnessed is beyond what I ever imagined possible.",
    impact: "Village transformed, 50 mobilizers trained, multiple community projects launched",
  },
]

function extractYouTubeId(url: string): string | null {
  if (!url) return null

  try {
    const parsed = new URL(url.trim())

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1) || null
    }

    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v")
      if (v) return v
    }

    return null
  } catch {
    return null
  }
}

function iconForCategory(category: string): typeof Heart {
  const normalized = category.toLowerCase()

  if (normalized.includes("violence") || normalized.includes("peace")) {
    return Heart
  }

  if (
    normalized.includes("econom") ||
    normalized.includes("socio") ||
    normalized.includes("empower")
  ) {
    return TrendingUp
  }

  if (normalized.includes("teen") || normalized.includes("mother")) {
    return Users
  }

  if (normalized.includes("community") || normalized.includes("village")) {
    return Home
  }

  return Heart
}

export default function CompassionStories() {
  const [stories, setStories] = useState<StoryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showMore, setShowMore] = useState(false)
  const STORIES_PER_PAGE = 4 // Show 4 stories initially

  useEffect(() => {
    const loadStories = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const response = await fetch("/api/stories", {
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error(`Failed to load stories: ${response.status}`)
        }

        const data = await response.json()
        const dynamicStories = (data.stories ?? []).map((story: any) => {
          const rawImage = ((story.imageUrl as string) ?? "").trim()
          const rawVideo = ((story.videoUrl as string) ?? "").trim()

          let image = rawImage
          if (!image && rawVideo) {
            const id = extractYouTubeId(rawVideo)
            if (id) {
              image = `https://img.youtube.com/vi/${id}/hqdefault.jpg`
            }
          }

          return {
            icon: iconForCategory((story.category as string) ?? ""),
            title: story.title as string,
            category: (story.category as string) || "Story",
            excerpt: (story.excerpt as string) ?? "",
            story: (story.story as string) ?? "",
            impact: (story.impact as string) ?? "",
            image: image || undefined,
            videoUrl: rawVideo || undefined,
          }
        }) as StoryItem[]

        if (dynamicStories.length > 0) {
          setStories(dynamicStories)
        } else {
          setStories(staticStories)
        }
      } catch (error) {
        console.error("Failed to load public stories", error)
        setError("Failed to load stories")
        setStories(staticStories)
      } finally {
        setIsLoading(false)
      }
    }

    loadStories()
  }, [])

  // Pagination for stories
  const displayedStories = showMore ? stories : stories.slice(0, STORIES_PER_PAGE)
  const hasMoreStories = stories.length > STORIES_PER_PAGE

  return (
    <div className="min-h-screen">
      <PageHero
        title="Compassion Stories"
        subtitle="Real stories of transformation, hope, and empowerment from the people we serve"
        image="/images/act8.jpg"
        imageAlt="Compassion stories from Rwanda"
        imagePosition="center 30%"
      />

      {/* Introduction */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="rule-gold mx-auto mb-8" aria-hidden />
            <p className="t-lead text-ink/85 text-pretty">
              These are not just statistics—they are real people with real stories. Behind every number is a life
              transformed, a family restored, a community empowered. These testimonies demonstrate the power of
              community-driven transformation and the impact of walking alongside people in their journey toward
              dignity, self-reliance, and hope.
            </p>
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            {isLoading ? (
              <div className="space-y-8" aria-busy="true">
                {[0, 1].map((i) => (
                  <div key={i} className="h-72 animate-pulse rounded-2xl bg-white" />
                ))}
                <p className="sr-only">Loading stories...</p>
              </div>
            ) : error ? (
              <div className="mb-10 rounded-2xl bg-white py-8 text-center">
                <p className="mb-4 text-red-600">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="btn btn-primary"
                >
                  Try Again
                </button>
              </div>
            ) : stories.length === 0 ? (
              <div className="rounded-2xl bg-white py-14 text-center">
                <p className="mb-2 text-foreground/70">No stories available yet.</p>
                <p className="text-sm text-foreground/50">Check back soon for inspiring stories of transformation!</p>
              </div>
            ) : (
              <>
                <div className="space-y-8 md:space-y-10">
                  {displayedStories.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <article
                        key={index}
                        className={`grid overflow-hidden rounded-2xl border border-border bg-white ${item.image ? "lg:grid-cols-5" : ""}`}
                      >
                        {item.image && (
                          <div className="relative min-h-60 bg-muted lg:col-span-2">
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className={`p-8 md:p-10 ${item.image ? "lg:col-span-3" : ""}`}>
                          <div className="mb-6 flex items-start gap-4">
                            <div className="icon-badge">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-text">{item.category}</div>
                              <h2 className="t-h2 text-ink">{item.title}</h2>
                            </div>
                          </div>
                          <div className="space-y-5">
                            <p className="t-quote border-l-4 border-gold pl-5 italic text-ink/80">{item.excerpt}</p>
                            <p className="leading-[1.8] text-foreground/75">{item.story}</p>
                            {item.impact && (
                              <div className="border-t border-border pt-5">
                                <p className="text-sm font-semibold text-primary">Impact: {item.impact}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {/* Show More Button */}
                {hasMoreStories && (
                  <div className="pt-10 text-center">
                    <button
                      onClick={() => setShowMore(!showMore)}
                      className="btn btn-outline bg-white"
                    >
                      {showMore ? (
                        <>
                          <ChevronDown className="h-4 w-4 rotate-180" />
                          Show Less Stories
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4" />
                          Show More Stories ({stories.length - STORIES_PER_PAGE} more)
                        </>
                      )}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Stories Behind the Numbers" />
            <StatRow
              className="border border-border"
              items={[
                { value: "140K+", label: "People Reached", note: "Each with their own story" },
                { value: "86K+", label: "Women Empowered", note: "Each building a better future" },
                { value: "76K+", label: "Reached by EDV", note: "Families finding peace" },
                { value: "600+", label: "Teen Mothers", note: "Hope restored" },
              ]}
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Be Part of More Stories Like These"
        tone="blue"
        actions={
          <>
            <Link href="/get-involved" className="btn btn-gold">
              Get Involved
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Contact Us
            </Link>
          </>
        }
      >
        Your support can help write the next chapter of transformation for families and communities across Rwanda.
      </CtaBand>
    </div>
  )
}
