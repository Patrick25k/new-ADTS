"use client";

import { useEffect, useMemo, useState } from "react";
import { Briefcase, MapPin, Calendar, ChevronDown } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { StatRow } from "@/components/site/stat-row";
import { CtaBand } from "@/components/site/cta-band";
import { useToast } from "@/components/ui/use-toast";

type JobStatus = "Open" | "Closed" | string;

interface PublicJob {
  id: string;
  title: string;
  description: string;
  department: string;
  location: string;
  type: string;
  postDate: string | null;
  deadline: string | null;
  requirements: string[];
  status: JobStatus;
}

export default function Jobs() {
  const { toast } = useToast();
  const [jobs, setJobs] = useState<PublicJob[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/api/jobs");

        if (!response.ok) {
          throw new Error("Failed to load jobs");
        }

        const data = await response.json();
        const items: PublicJob[] = (data.jobs ?? []).map((job: any) => ({
          id: job.id as string,
          title: (job.title as string) ?? "",
          description: (job.description as string) ?? "",
          department: (job.department as string) ?? "",
          location: (job.location as string) ?? "",
          type: (job.type as string) ?? "",
          postDate: (job.postDate as string | null) ?? null,
          deadline: (job.deadline as string | null) ?? null,
          requirements: Array.isArray(job.requirements)
            ? (job.requirements as string[])
            : [],
          status: (job.status as string) ?? "Open",
        }));

        setJobs(items);
      } catch (error) {
        console.error("Failed to load jobs", error);
        toast({
          title: "Failed to load jobs",
          description: "Please try again later.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadJobs();
  }, [toast]);

  const openJobs = useMemo(
    () => jobs.filter((job) => (job.status || "Open") === "Open"),
    [jobs],
  );

  return (
    <div className="min-h-screen">
      <PageHero
        title="Career Opportunities"
        subtitle="Join our team in transforming lives and empowering communities across Rwanda"
        image="/images/image_2.jpeg"
        imageAlt="Career opportunities at ADTS Rwanda"
        imagePosition="center 40%"
      />

      {/* Why Work With Us */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              title="Why Work With ADTS Rwanda?"
              intro="At ADTS Rwanda, you'll be part of a mission-driven team committed to social transformation, gender equality, and sustainable development. We offer meaningful work, professional growth, and the opportunity to make a real difference."
            />
            <StatRow
              className="border border-border"
              items={[
                { value: "28", label: "Years of Impact" },
                { value: "140K+", label: "Lives Transformed" },
                { value: "Values", label: "Integrity, Innovation, Solidarity" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Current Openings" align="left" />
            {isLoading && openJobs.length === 0 && (
              <div className="space-y-4" aria-busy="true">
                <div className="h-48 animate-pulse rounded-2xl bg-white" />
                <p className="text-sm text-foreground/60">
                  Loading current openings...
                </p>
              </div>
            )}
            {!isLoading && openJobs.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-12 text-center">
                <p className="text-foreground/65">
                  There are currently no open positions. Please check back later.
                </p>
              </div>
            )}
            <div className="space-y-6">
              {openJobs.slice(0, showMore ? openJobs.length : 2).map((job) => (
                <article
                  key={job.id}
                  className="surface border-l-[3px] border-l-primary p-7 md:p-9"
                >
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        job.status === "Open"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {job.status}
                    </span>
                  </div>
                  <h3 className="t-h3 mb-4 text-ink">
                    {job.title}
                  </h3>
                  <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground/65">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      {job.location || "Rwanda"}
                    </span>
                    {job.type && (
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="h-4 w-4" />
                        {job.type}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      Deadline:{" "}
                      {job.deadline
                        ? new Date(job.deadline).toLocaleDateString()
                        : "TBA"}
                    </span>
                  </div>
                  <p className="mb-5 leading-relaxed text-foreground/75">
                    {job.description}
                  </p>
                  {job.requirements.length > 0 && (
                    <div className="mb-6 rounded-xl bg-sand p-5">
                      <h4 className="mb-3 font-semibold text-ink">
                        Key Requirements:
                      </h4>
                      <ul className="space-y-2 text-sm text-foreground/75">
                        {job.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {job.status === "Open" && (
                    <a href="/contact" className="btn btn-primary">
                      Apply Now
                    </a>
                  )}
                </article>
              ))}

              {/* Show More/Less Button */}
              {openJobs.length > 2 && (
                <div className="pt-4 text-center">
                  <button
                    onClick={() => setShowMore(!showMore)}
                    className="btn btn-outline bg-white"
                  >
                    {showMore ? (
                      <>
                        <ChevronDown className="h-4 w-4 rotate-180" />
                        Show Less Jobs
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" />
                        Show More Jobs ({openJobs.length - 2} more)
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="How to Apply" align="left" />
            <ol className="grid gap-5 md:grid-cols-2">
              <li className="surface relative p-7">
                <h3 className="t-h4 mb-2 text-ink">
                  1. Review Job Description
                </h3>
                <p className="leading-relaxed text-foreground/70">
                  Carefully read the job description, requirements, and responsibilities to ensure you meet the qualifications.
                </p>
              </li>
              <li className="surface relative p-7">
                <h3 className="t-h4 mb-2 text-ink">
                  2. Prepare Application Documents
                </h3>
                <p className="leading-relaxed text-foreground/70">
                  Prepare your CV, cover letter, and copies of relevant certificates and references. Ensure all documents are up to date.
                </p>
              </li>
              <li className="surface relative p-7">
                <h3 className="t-h4 mb-2 text-ink">
                  3. Submit Your Application
                </h3>
                <p className="leading-relaxed text-foreground/70">
                  Email your application to rwandaadts@gmail.com with the job title in the subject line. Applications must be received before the deadline.
                </p>
              </li>
              <li className="surface relative p-7">
                <h3 className="t-h4 mb-2 text-ink">
                  4. Selection Process
                </h3>
                <p className="leading-relaxed text-foreground/70">
                  Shortlisted candidates will be contacted for interviews. Only successful applicants will be notified.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Equal Opportunity */}
      <section className="section-sm bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              title="Equal Opportunity Employer"
              intro="ADTS Rwanda is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment for all employees. We encourage applications from women, people with disabilities, and members of historically marginalized communities."
              className="mb-0 md:mb-0"
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Questions About Careers?"
        actions={
          <>
            <a href="tel:+250788308255" className="btn btn-gold">
              +250 788 308 255
            </a>
            <a
              href="mailto:rwandaadts@gmail.com?subject=Career Inquiry"
              className="btn btn-outline-light"
            >
              rwandaadts@gmail.com
            </a>
          </>
        }
      >
        For inquiries about job openings, application procedures, or
        working at ADTS Rwanda, please contact our HR department.
      </CtaBand>
    </div>
  );
}
