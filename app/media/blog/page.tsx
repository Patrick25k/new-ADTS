"use client"

import { useState, useEffect } from "react"
import { Calendar, User, ArrowRight, ChevronDown, Mail, CheckCircle } from "lucide-react"
import Link from "next/link"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"

interface BlogPost {
  id: string
  title: string
  date: string
  author: string
  category: string
  excerpt: string
  image: string
  featured: boolean
}

const staticBlogPosts: BlogPost[] = [
    {
      id: "1",
      title: "25 Years of Transformation: Reflecting on ADTS Rwanda's Journey",
      date: "March 15, 2024",
      author: "ADTS Rwanda Team",
      category: "Organizational Updates",
      excerpt:
        "As we celebrate over two decades of service, we reflect on the journey from post-genocide recovery to sustainable community transformation. Discover the milestones, challenges, and triumphs that have shaped ADTS Rwanda.",
      image: "/images/image1.jpg",
      featured: true,
    },
    {
      id: "2",
      title: "The Power of Training for Transformation: A Methodology That Changes Lives",
      date: "February 28, 2024",
      author: "Program Team",
      category: "Methodologies",
      excerpt:
        "Training for Transformation (TFT) is more than a training program—it's a philosophy of empowerment. Learn how this Paulo Freire-inspired approach has trained 6,732 community mobilizers and transformed countless communities.",
      image: "/images/image3.jpg",
      featured: false,
    },
    {
      id: "3",
      title: "Breaking the Cycle: How VSL Groups Are Lifting Women Out of Poverty",
      date: "February 10, 2024",
      author: "Economic Empowerment Team",
      category: "Socio-Economic Empowerment",
      excerpt:
        "Voluntary Savings and Loan groups have created 51,259 members, with 82% being women. Discover how this simple yet powerful model is transforming economic realities for Rwanda's poorest women.",
      image: "/images/image_37.jpeg",
      featured: false,
    },
    {
      id: "4",
      title: "Ending Domestic Violence: A Community-Led Approach",
      date: "January 25, 2024",
      author: "EDV Program Team",
      category: "Gender Equality",
      excerpt:
        "Domestic violence doesn't end with laws and policies alone—it requires community mobilization, behavior change, and grassroots action. Learn how our EDV working groups are creating peaceful families across Rwanda.",
      image: "/images/image4.jpg",
      featured: false,
    },
    {
      id: "5",
      title: "Teen Mothers: From Stigma to Success",
      date: "January 10, 2024",
      author: "Youth Programs Team",
      category: "Youth Empowerment",
      excerpt:
        "Teen pregnancy often leads to rejection, poverty, and lost opportunities. But it doesn't have to. Discover how our teen mothers' program is restoring hope and creating pathways to success for 600+ young mothers.",
      image: "/images/image_9.jpeg",
      featured: false,
    },
    {
      id: "6",
      title: "The Role of Gender Focal Points in Preventing GBV",
      date: "December 20, 2023",
      author: "Gender Team",
      category: "Gender Equality",
      excerpt:
        "Gender focal points are unsung heroes in the fight against gender-based violence. Learn how these trained community members are monitoring, preventing, and responding to GBV at the grassroots level.",
      image: "/images/image6.jpg",
      featured: false,
    },
]

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showMore, setShowMore] = useState(false)
  const POSTS_PER_PAGE = 6 // 2 rows × 3 columns

  // Newsletter subscription state
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscriptionMessage, setSubscriptionMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        setIsLoading(true)
        setError(null)
        
        const response = await fetch("/api/blogs", {
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error(`Failed to load blogs: ${response.status}`)
        }

        const data = await response.json()
        const dynamicPosts = (data.blogs ?? []).map((post: any) => ({
          id: post.id as string,
          title: post.title as string,
          date: (post.date as string) ?? "",
          author: (post.authorName as string) || "ADTS Rwanda Team",
          category: (post.category as string) || "Blog",
          excerpt: (post.excerpt as string) ?? "",
          image: (post.coverImageUrl as string) || "/placeholder.svg",
          featured: Boolean(post.featured),
        })) as BlogPost[]

        setBlogPosts(dynamicPosts)
      } catch (error) {
        console.error("Failed to load public blogs", error)
        setError("Failed to load blog posts")
      } finally {
        setIsLoading(false)
      }
    }

    loadBlogs()
  }, [])

  // Separate featured and regular posts
  const featuredPosts = blogPosts.filter(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)
  
  // Pagination for recent posts
  const displayedPosts = showMore ? regularPosts : regularPosts.slice(0, POSTS_PER_PAGE)
  const hasMorePosts = regularPosts.length > POSTS_PER_PAGE

  // If no featured posts, use the most recent regular post as featured
  const mainFeaturedPost = featuredPosts.length > 0 ? featuredPosts[0] : (blogPosts.length > 0 ? blogPosts[0] : null)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setSubscriptionMessage({ type: 'error', text: 'Please enter your email address' })
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setSubscriptionMessage({ type: 'error', text: 'Please enter a valid email address' })
      return
    }

    setIsSubscribing(true)
    setSubscriptionMessage(null)

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email.trim(), name: name.trim() || null }),
      })

      const data = await response.json()

      if (response.ok) {
        setSubscriptionMessage({ type: 'success', text: data.message })
        setEmail('')
        setName('')
      } else {
        setSubscriptionMessage({ type: 'error', text: data.error || 'Subscription failed' })
      }
    } catch (error) {
      console.error('Subscription error:', error)
      setSubscriptionMessage({ type: 'error', text: 'Something went wrong. Please try again.' })
    } finally {
      setIsSubscribing(false)
    }
  }

  return (
    <div className="min-h-screen">
      <PageHero
        title="Blog"
        subtitle="Insights, updates, and reflections on social transformation in Rwanda"
        image="/images/image5.jpg"
        imageAlt="ADTS Rwanda blog and insights"
      />

      {/* Featured Post */}
      {!isLoading && !error && mainFeaturedPost && (
        <section className="section bg-white">
          <div className="site-container">
            <div className="mx-auto max-w-6xl">
              <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-text">
                <span className="rule-gold w-8" aria-hidden />
                Featured Post
              </div>
              <article className="group grid items-center gap-8 md:grid-cols-2 lg:gap-14">
                <Link
                  href={`/media/blog/${mainFeaturedPost.id}`}
                  className="block aspect-[16/10] overflow-hidden rounded-2xl bg-muted"
                  tabIndex={-1}
                  aria-hidden
                >
                  <img
                    src={mainFeaturedPost.image || "/placeholder.svg"}
                    alt={mainFeaturedPost.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground/60">
                    <span className="pill">{mainFeaturedPost.category}</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {mainFeaturedPost.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User className="h-4 w-4" />
                      {mainFeaturedPost.author}
                    </span>
                  </div>
                  <h2 className="t-h2 mb-4 text-ink">
                    <Link href={`/media/blog/${mainFeaturedPost.id}`} className="transition-colors hover:text-primary">
                      {mainFeaturedPost.title}
                    </Link>
                  </h2>
                  <p className="mb-7 text-base leading-relaxed text-foreground/70 md:text-[1.0625rem]">{mainFeaturedPost.excerpt}</p>
                  <Link
                    href={`/media/blog/${mainFeaturedPost.id}`}
                    className="btn btn-primary"
                  >
                    Read More <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-6xl">
            <SectionHeading title="Recent Posts" align="left" />
            {isLoading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-80 animate-pulse rounded-2xl bg-white" />
                ))}
                <p className="sr-only">Loading posts...</p>
              </div>
            ) : error ? (
              <div className="rounded-2xl bg-white py-12 text-center">
                <p className="mb-4 text-red-600">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="btn btn-primary"
                >
                  Try Again
                </button>
              </div>
            ) : blogPosts.length === 0 ? (
              <div className="rounded-2xl bg-white py-14 text-center">
                <p className="mb-2 text-foreground/70">No blog posts available yet.</p>
                <p className="text-sm text-foreground/50">Check back soon for new content!</p>
              </div>
            ) : (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {displayedPosts.map((post) => (
                    <article
                      key={post.id}
                      className="surface surface-hover group flex h-full flex-col overflow-hidden"
                    >
                      <Link href={`/media/blog/${post.id}`} className="block aspect-[16/10] overflow-hidden bg-muted" tabIndex={-1} aria-hidden>
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col p-6">
                        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-foreground/60">
                          <span className="pill">{post.category}</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {post.date}
                          </span>
                        </div>
                        <h3 className="t-h4 mb-2 line-clamp-2 text-ink">
                          <Link href={`/media/blog/${post.id}`} className="transition-colors hover:text-primary">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-foreground/70">{post.excerpt}</p>
                        <Link
                          href={`/media/blog/${post.id}`}
                          className="link-arrow mt-auto"
                        >
                          Read More <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Show More Button */}
                {hasMorePosts && (
                  <div className="pt-10 text-center">
                    <button
                      onClick={() => setShowMore(!showMore)}
                      className="btn btn-outline bg-white"
                    >
                      {showMore ? (
                        <>
                          <ChevronDown className="h-4 w-4 rotate-180" />
                          Show Less Posts
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4" />
                          Show More Posts ({regularPosts.length - POSTS_PER_PAGE} more)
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

      {/* Newsletter Signup */}
      <section className="section bg-ink text-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="t-h2">Stay Updated</h2>
            <p className="mx-auto mt-5 mb-9 max-w-2xl text-base leading-relaxed text-white/75 text-pretty md:text-[1.0625rem]">
              Subscribe to receive our latest blog posts, program updates, and stories of transformation directly in
              your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="mx-auto max-w-2xl">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">Email</label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubscribing}
                  autoComplete="email"
                  className="h-12 flex-1 rounded-md border border-white/15 bg-white/[0.06] px-4 text-white placeholder:text-white/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 disabled:opacity-50"
                  required
                />
                <label htmlFor="newsletter-name" className="sr-only">Name</label>
                <input
                  id="newsletter-name"
                  type="text"
                  placeholder="Your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubscribing}
                  autoComplete="name"
                  className="h-12 flex-1 rounded-md border border-white/15 bg-white/[0.06] px-4 text-white placeholder:text-white/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="btn btn-gold h-12 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubscribing ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                      Subscribing...
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" />
                      Subscribe
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Subscription Message */}
            {subscriptionMessage && (
              <div
                role="status"
                className={`mt-6 inline-flex items-center gap-2 rounded-lg p-4 ${
                  subscriptionMessage.type === 'success'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {subscriptionMessage.type === 'success' ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <Mail className="h-5 w-5" />
                )}
                <span>{subscriptionMessage.text}</span>
              </div>
            )}

            <p className="mt-6 text-sm text-white/50">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
