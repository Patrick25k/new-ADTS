"use client"

import { useState, useEffect } from "react";
import { Calendar, FileText, Download, ChevronDown } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { StatRow } from "@/components/site/stat-row";
import { CtaBand } from "@/components/site/cta-band";

interface PublicTender {
  id: string;
  title: string;
  description: string;
  reference: string;
  category: string;
  status: string;
  featured: boolean;
  priority: string;
  publishDate: string | null;
  deadline: string | null;
  budget: string;
  budgetMin: number | null;
  budgetMax: number | null;
  requirements: string[];
  documentUrl: string;
  createdAt: string;
}

export default function Tender() {
  const [tenders, setTenders] = useState<PublicTender[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    async function loadTenders() {
      try {
        setIsLoading(true);
        
        const response = await fetch("/api/tenders");
        if (!response.ok) throw new Error("Failed to load tenders");
        
        const data = await response.json();
        setTenders(data.tenders || []);
      } catch (error) {
        console.error("Failed to load tenders", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadTenders();
  }, []);

  const openTenders = tenders.filter((t) => t.status === "Open");
  const displayTenders = openTenders.length > 0 ? openTenders : tenders;

  return (
    <div className="min-h-screen">
      <PageHero
        title="Tenders"
        subtitle="Current procurement opportunities and tender announcements"
        image="/images/image2.jpg"
        imageAlt="ADTS Rwanda tenders and procurement"
        imagePosition="center 30%"
      />

      {/* Introduction */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              title="Procurement Opportunities"
              intro="ADTS Rwanda is committed to transparent and competitive procurement processes. We invite qualified suppliers, contractors, and service providers to participate in our tenders. All procurement follows Rwanda Governance Board (RGB) guidelines and best practices."
            />
            <StatRow
              className="border border-border"
              items={[
                { value: "Fair", label: "Competitive & Transparent Process" },
                { value: "Open", label: "Equal Opportunity for All" },
                { value: "RGB", label: "Compliant Procurement" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Current Tenders */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Current Tenders" align="left" />
            {isLoading ? (
              <div className="space-y-4" aria-busy="true">
                <div className="h-44 animate-pulse rounded-2xl bg-white" />
                <p className="text-sm text-foreground/60">
                  Loading tenders...
                </p>
              </div>
            ) : displayTenders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-12 text-center">
                <p className="text-foreground/65">
                  There are currently no active tenders. Please check back later.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {displayTenders.slice(0, showMore ? displayTenders.length : 2).map((tender) => (
                  <article
                    key={tender.id}
                    className="surface border-l-[3px] border-l-primary p-7 md:p-9"
                  >
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          tender.status === "Open"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {tender.status}
                      </span>
                      <span className="pill">
                        {tender.category}
                      </span>
                    </div>
                    <h3 className="t-h3 mb-3 text-ink">
                      {tender.title}
                    </h3>
                    <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground/65">
                      <span className="flex items-center gap-1.5">
                        <FileText className="h-4 w-4" />
                        {tender.reference}
                      </span>
                      {tender.deadline && (
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4" />
                          Deadline: {new Date(tender.deadline).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <p className="leading-relaxed text-foreground/75">{tender.description}</p>
                    {tender.budget && (
                      <p className="mt-3 text-sm text-foreground/75">
                        <span className="font-semibold text-ink">Estimated budget:</span>{" "}
                        {tender.budget}
                      </p>
                    )}
                    {tender.status === "Open" && tender.documentUrl && (
                      <a
                        href={tender.documentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary mt-6"
                      >
                        <Download className="h-4 w-4" />
                        Download Tender Document
                      </a>
                    )}
                  </article>
                ))}

                {/* Show More/Less Button */}
                {displayTenders.length > 2 && (
                  <div className="pt-4 text-center">
                    <button
                      onClick={() => setShowMore(!showMore)}
                      className="btn btn-outline bg-white"
                    >
                      {showMore ? (
                        <>
                          <ChevronDown className="h-4 w-4 rotate-180" />
                          Show Less Tenders
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4" />
                          Show More Tenders ({displayTenders.length - 2} more)
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="How to Submit a Bid" align="left" />
            <ol className="grid gap-5 md:grid-cols-2">
              <li className="surface relative p-7">
                <h3 className="t-h4 mb-2 text-ink">
                  1. Review Tender Documents
                </h3>
                <p className="leading-relaxed text-foreground/70">
                  Download and carefully review all tender documents, including terms of reference, specifications, and submission requirements.
                </p>
              </li>
              <li className="surface relative p-7">
                <h3 className="t-h4 mb-2 text-ink">
                  2. Prepare Your Bid
                </h3>
                <p className="leading-relaxed text-foreground/70">
                  Prepare your technical and financial proposals according to the specifications outlined in the tender document. Ensure all required documents are included.
                </p>
              </li>
              <li className="surface relative p-7">
                <h3 className="t-h4 mb-2 text-ink">
                  3. Submit Before Deadline
                </h3>
                <p className="leading-relaxed text-foreground/70">
                  Submit your sealed bid to ADTS Rwanda offices before the deadline. Late submissions will not be accepted.
                </p>
              </li>
              <li className="surface relative p-7">
                <h3 className="t-h4 mb-2 text-ink">
                  4. Evaluation & Award
                </h3>
                <p className="leading-relaxed text-foreground/70">
                  Bids will be evaluated based on technical and financial criteria. Successful bidders will be notified and contracts awarded.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <CtaBand
        title="Questions About Tenders?"
        tone="blue"
        actions={
          <>
            <a href="tel:+250788308255" className="btn btn-gold">
              +250 788 308 255
            </a>
            <a
              href="mailto:rwandaadts@gmail.com?subject=Tender Inquiry"
              className="btn btn-outline-light"
            >
              rwandaadts@gmail.com
            </a>
          </>
        }
      >
        For inquiries about tender documents, clarifications, or
        submission procedures, please contact our procurement office.
      </CtaBand>
    </div>
  );
}
