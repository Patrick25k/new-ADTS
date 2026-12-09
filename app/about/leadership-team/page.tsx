"use client"

import { useState, useEffect } from "react";
import { Users, Shield, Target } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaBand } from "@/components/site/cta-band";

interface PublicTeamMember {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  location: string;
  status: string;
  featured: boolean;
  imageUrl: string;
  bio: string;
  skills: string[];
  joinDate: string | null;
  createdAt: string;
}

export default function LeadershipTeam() {
  const [members, setMembers] = useState<PublicTeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadMembers() {
      try {
        setIsLoading(true);
        
        const response = await fetch("/api/team");
        if (!response.ok) throw new Error("Failed to load team members");
        
        const data = await response.json();
        setMembers(data.members || []);
      } catch (error) {
        console.error("Failed to load leadership team", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadMembers();
  }, []);

  const leadershipMembers = members.filter((m) =>
    m.department.toLowerCase().includes("leadership"),
  );
  const featuredMembers = members.filter((m) => m.featured);
  const displayMembers = leadershipMembers.length > 0 ? leadershipMembers : featuredMembers;

  return (
    <div className="min-h-screen">
      <PageHero
        title="Our Leadership Team"
        subtitle="Dedicated leaders guiding ADTS Rwanda's mission of transformation"
        image="/images/image_39.jpeg"
        imageAlt="ADTS Rwanda leadership"
        size="lg"
      />

      {/* Governance Structure */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              title="Governance Structure"
              intro="ADTS Rwanda is governed by a robust structure that ensures accountability, transparency, and effective program delivery."
            />

            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-2xl bg-ink p-8 text-white md:p-10">
                <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-2xl" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="t-h3 mb-3">
                      General Assembly
                    </h3>
                    <p className="mb-4 text-base leading-relaxed text-white/85 md:text-[1.0625rem]">
                      The supreme authority of ADTS Rwanda, composed of 32
                      members who provide strategic direction and oversight.
                    </p>
                    <div className="text-sm leading-relaxed text-white/65">
                      <strong className="text-gold">Role:</strong> Sets organizational policy,
                      approves strategic plans, elects leadership, and ensures
                      accountability to stakeholders and beneficiaries.
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="surface p-7 md:p-8">
                  <div className="icon-badge mb-5">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h3 className="t-h4 mb-3 text-ink">
                    Internal Audit Committee
                  </h3>
                  <p className="leading-relaxed text-foreground/70">
                    Ensures financial integrity, compliance with regulations,
                    and proper use of resources. Conducts regular audits and
                    reports to the General Assembly.
                  </p>
                </div>
                <div className="surface p-7 md:p-8">
                  <div className="icon-badge mb-5">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="t-h4 mb-3 text-ink">
                    Conflict Resolution Committee
                  </h3>
                  <p className="leading-relaxed text-foreground/70">
                    Addresses internal disputes, mediates conflicts, and ensures
                    a harmonious working environment aligned with our values of
                    mutual respect and solidarity.
                  </p>
                </div>
              </div>

              <div className="surface border-l-[3px] border-l-gold p-7 md:p-9">
                <h3 className="t-h3 mb-4 text-ink">
                  National Coordination
                </h3>
                <p className="mb-4 leading-relaxed text-foreground/70">
                  The National Coordination team facilitates day-to-day
                  management and coordinates all programs across Rwanda. This
                  team translates strategic vision into operational reality,
                  manages partnerships, oversees program implementation, and
                  ensures quality and impact.
                </p>
                <div className="text-sm leading-relaxed text-foreground/60">
                  <strong className="text-ink">Responsibilities:</strong> Program management,
                  partnership coordination, financial oversight, monitoring and
                  evaluation, staff supervision, and stakeholder engagement.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Profiles (real data) */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              title="Leadership Profiles"
              intro="These leaders oversee programs, governance, and day-to-day management of ADTS Rwanda, ensuring our work remains rooted in communities and driven by our core values."
            />

            {isLoading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-44 animate-pulse rounded-2xl bg-white" />
                ))}
                <p className="sr-only">Loading leadership team...</p>
              </div>
            ) : displayMembers.length === 0 ? (
              <p className="text-center text-sm text-foreground/60">
                Leadership profiles will appear here once team members are added in the
                admin dashboard.
              </p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayMembers.map((member) => (
                  <article
                    key={member.id}
                    className="surface surface-hover flex flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-brand-blue-soft">
                      {member.imageUrl ? (
                        <img
                          src={member.imageUrl}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <span className="t-num text-primary">
                            {member.name
                              .split(" ")
                              .filter(Boolean)
                              .map((part) => part[0]?.toUpperCase())
                              .slice(0, 2)
                              .join("") || "TM"}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="t-h4 text-ink">{member.name}</h3>
                      <p className="mt-1 font-medium text-primary">
                        {member.position || "Leadership"}
                      </p>
                      {(member.department || member.location) && (
                        <p className="mt-1 text-xs text-foreground/60">
                          {member.department}
                          {member.department && member.location && " · "}
                          {member.location}
                        </p>
                      )}
                      {member.bio && (
                        <p className="mt-4 text-sm leading-relaxed text-foreground/70">{member.bio}</p>
                      )}
                      {member.skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {member.skills.map((skill) => (
                            <span key={skill} className="pill">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Leadership Principles */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="Our Leadership Principles" />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
              {[
                {
                  t: "Servant Leadership",
                  d: "Our leaders serve the mission and the people, not their own interests. Leadership is about empowerment, not control.",
                },
                {
                  t: "Participatory Decision-Making",
                  d: "We value the voices and wisdom of all stakeholders, especially beneficiaries, in shaping our programs and strategies.",
                },
                {
                  t: "Accountability & Transparency",
                  d: "We hold ourselves accountable to our beneficiaries, partners, and donors through transparent reporting and evaluation.",
                },
                {
                  t: "Continuous Learning",
                  d: "Our leaders are committed to ongoing learning, reflection, and adaptation to improve our impact and effectiveness.",
                },
              ].map((p, i) => (
                <div key={p.t} className="flex gap-6 bg-white p-8">
                  <span className="t-h4 text-gold-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="t-h4 mb-2 text-ink">{p.t}</h3>
                    <p className="leading-relaxed text-foreground/70">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Connect With Our Team"
        actions={
          <>
            <a href="tel:+250788308255" className="btn btn-gold">
              +250 788 308 255
            </a>
            <a href="mailto:rwandaadts@gmail.com" className="btn btn-outline-light">
              rwandaadts@gmail.com
            </a>
          </>
        }
      >
        For partnership inquiries, program information, or to learn more
        about our governance and leadership, please contact us.
      </CtaBand>
    </div>
  );
}
