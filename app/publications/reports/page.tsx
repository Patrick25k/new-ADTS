"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  Download,
  Calendar,
  ChevronDown,
  Eye,
  X,
} from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { StatRow } from "@/components/site/stat-row";
import { CtaBand } from "@/components/site/cta-band";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const REPORTS_PER_PAGE = 6;

interface PublicReport {
  id: string;
  title: string;
  description: string;
  category: string;
  year: string;
  pages: number;
  size: string;
  documentUrl: string;
}

export default function Reports() {
  const { toast } = useToast();
  const [reports, setReports] = useState<PublicReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [previewReport, setPreviewReport] = useState<PublicReport | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(reports.length / REPORTS_PER_PAGE));
  const paginatedReports = reports.slice(
    (currentPage - 1) * REPORTS_PER_PAGE,
    currentPage * REPORTS_PER_PAGE,
  );

  const closePreview = () => setPreviewReport(null);

  const normalizeDocumentUrl = (url?: string | null) => {
    if (!url) return "";

    let path = url;
    try {
      path = new URL(url, window.location.origin).pathname;
    } catch {
      // ignore invalid absolute URLs
    }

    const extractFileName = (candidate: string) => {
      const match = candidate.match(/([^/\\?#]+\.pdf)$/i);
      return match?.[1] ?? null;
    };

    const patterns = [
      /\/api\/documents\/([^/?#]+)(?:[?#].*)?$/i,
      /\/(?:storage\/)?uploads\/documents\/([^/?#]+)(?:[?#].*)?$/i,
      /\/documents\/([^/?#]+\.pdf)(?:[?#].*)?$/i,
    ];

    for (const pattern of patterns) {
      const match = path.match(pattern);
      if (match?.[1]) {
        return `/api/documents/${match[1]}`;
      }
    }

    const fileName = extractFileName(path);
    if (fileName) {
      return `/api/documents/${fileName}`;
    }

    return url;
  };

  const previewUrl = normalizeDocumentUrl(previewReport?.documentUrl);

  useEffect(() => {
    const loadReports = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/api/reports");

        if (!response.ok) {
          throw new Error("Failed to load reports");
        }

        const data = await response.json();
        const items: PublicReport[] = (data.reports ?? []).map(
          (report: any) => ({
            id: report.id as string,
            title: (report.title as string) ?? "",
            description: (report.description as string) ?? "",
            category: (report.category as string) ?? "",
            year: (report.year as string) ?? "",
            pages: Number(report.pages ?? 0),
            size: (report.size as string) ?? "",
            documentUrl: (report.documentUrl as string) ?? "",
          }),
        );

        setReports(items);
      } catch (error) {
        console.error("Failed to load reports", error);
        toast({
          title: "Failed to load reports",
          description: "Please try again later.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadReports();
  }, [toast]);

  useEffect(() => {
    setCurrentPage(1);
  }, [reports]);

  return (
    <div className="min-h-screen">
      <PageHero
        title="Reports & Publications"
        subtitle="Access our annual reports, program evaluations, and research documentation"
        image="/images/image3.jpg"
        imageAlt="ADTS Rwanda reports and publications"
      />

      {/* Introduction */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              title="Transparency & Evidence-Based Programming"
              intro="At ADTS Rwanda, we are committed to transparency, accountability, and evidence-based programming. Our reports document our impact, share lessons learned, and contribute to the broader knowledge base on social transformation and community development."
            />
            <StatRow
              className="border border-border"
              items={[
                { value: "28", label: "Years Documented" },
                { value: "100%", label: "Transparent Reporting" },
                { value: "RGB", label: "Compliant" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Reports List */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Available Reports" align="left" className="mb-0 md:mb-0" />
            <div className="mt-10">
              {isLoading && reports.length === 0 && (
                <div className="space-y-4" aria-busy="true">
                  <div className="h-56 animate-pulse rounded-2xl bg-white" />
                  <p className="text-sm text-foreground/60">Loading reports...</p>
                </div>
              )}
              {!isLoading && reports.length === 0 && (
                <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-12 text-center">
                  <p className="text-foreground/65">
                    No reports are available at the moment. Please check back later.
                  </p>
                </div>
              )}
              {reports.length > 0 && (
                <>
                <div className="grid gap-6 md:grid-cols-2">
                  {paginatedReports.map((report) => (
                    <article
                      key={report.id}
                      className="surface p-7 md:p-8"
                    >
                      <div className="flex items-start gap-5">
                        <div className="flex h-14 w-12 flex-shrink-0 items-center justify-center rounded-md bg-ink text-gold shadow-sm">
                          <FileText className="h-6 w-6" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="mb-3 flex flex-wrap items-center gap-3">
                            <span className="pill">
                              {report.category}
                            </span>
                            <span className="flex items-center gap-1 text-sm text-foreground/60">
                              <Calendar className="h-4 w-4" />
                              {report.year || ""}
                            </span>
                          </div>

                          <h3 className="t-h4 mb-2 text-ink">
                            {report.title}
                          </h3>
                          <p className="mb-4 leading-relaxed text-foreground/70">
                            {report.description}
                          </p>

                          <div className="mb-5 flex items-center gap-3 text-sm text-foreground/60">
                            <span>
                              {report.pages
                                ? `${report.pages} pages`
                                : "Pages: N/A"}
                            </span>
                            <span aria-hidden>•</span>
                            <span>{report.size || "Size: N/A"}</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            {report.documentUrl && (
                              <Button
                                type="button"
                                variant="outline"
                                className="inline-flex h-11 items-center gap-2 px-5"
                                onClick={() => setPreviewReport(report)}
                              >
                                <Eye className="h-4 w-4" />
                                Preview
                              </Button>
                            )}
                            {report.documentUrl && (
                              <a
                                href={report.documentUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-primary h-11 px-5 py-0"
                              >
                                <Download className="h-4 w-4" />
                                Download Report
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    className="mt-10 flex items-center justify-center gap-2"
                    aria-label="Reports pagination"
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-11 w-11 rounded-full bg-white"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <Button
                          key={page}
                          variant={page === currentPage ? "default" : "outline"}
                          size="icon"
                          className={`h-11 w-11 rounded-full ${page === currentPage ? "" : "bg-white"}`}
                          onClick={() => setCurrentPage(page)}
                          aria-current={page === currentPage ? "page" : undefined}
                        >
                          {page}
                        </Button>
                      ),
                    )}

                    <Button
                      variant="outline"
                      size="icon"
                      className="h-11 w-11 rounded-full bg-white"
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                      aria-label="Next page"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </nav>
                )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <Dialog
        open={!!previewReport}
        onOpenChange={(open) => !open && closePreview()}
      >
        <DialogContent className="max-w-6xl w-[95vw] h-[92vh] p-0 overflow-hidden flex flex-col">
          <DialogHeader className="sr-only">
            <DialogTitle>Report Preview</DialogTitle>
          </DialogHeader>

          <div className="absolute top-3 right-3 z-50 flex items-center gap-2">
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Report"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground p-2 hover:opacity-90 transition-opacity shadow-md"
              >
                <Download className="h-5 w-5" />
              </a>
            )}
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={closePreview}
              title="Close Preview"
              className="rounded-lg shadow-md"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex-1 min-h-0 w-full bg-white">
            {previewUrl ? (
              <iframe
                src={`${previewUrl}#toolbar=0`}
                title={previewReport?.title || "Report Preview"}
                className="h-full w-full border-0"
              />
            ) : null}
          </div>
        </DialogContent>
      </Dialog>

      {/* Request Custom Reports */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              title="Request Custom Reports or Data"
              intro="Researchers, partners, and stakeholders can request additional data, custom reports, or access to our research documentation. We support evidence-based policy and program development."
              className="mb-9"
            />
            <a
              href="mailto:rwandaadts@gmail.com?subject=Report Request"
              className="btn btn-primary"
            >
              Request Report or Data
            </a>
          </div>
        </div>
      </section>

      {/* Research & Documentation */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Our Approach to Research & Documentation" align="left" />
            <div className="grid gap-5 md:grid-cols-2">
              {[
                {
                  t: "Rigorous Monitoring & Evaluation",
                  d: "We use robust M&E systems to track program outputs, outcomes, and impact. Our data collection methods include surveys, focus groups, case studies, and participatory evaluation.",
                },
                {
                  t: "Participatory Documentation",
                  d: "We involve beneficiaries and communities in documenting their own stories and outcomes, ensuring that their voices and perspectives are central to our reporting.",
                },
                {
                  t: "Learning & Adaptation",
                  d: "Our research and documentation inform continuous program improvement. We use evidence to adapt strategies, refine methodologies, and scale what works.",
                },
                {
                  t: "Knowledge Sharing",
                  d: "We share our findings with partners, policymakers, and the broader development community to contribute to collective learning and evidence-based practice.",
                },
              ].map((item) => (
                <div key={item.t} className="surface border-l-[3px] border-l-gold p-7">
                  <h3 className="t-h4 mb-2 text-ink">{item.t}</h3>
                  <p className="leading-relaxed text-foreground/70">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Questions About Our Reports?"
        tone="blue"
        actions={
          <>
            <a href="tel:+250788308255" className="btn btn-gold">
              +250 788 308 255
            </a>
            <a
              href="mailto:rwandaadts@gmail.com?subject=Report Inquiry"
              className="btn btn-outline-light"
            >
              rwandaadts@gmail.com
            </a>
          </>
        }
      >
        For inquiries about our reports, research methodology, or to
        request additional documentation, please contact us.
      </CtaBand>
    </div>
  );
}
