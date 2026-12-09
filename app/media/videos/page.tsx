"use client";

import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { useState, useEffect } from "react";
import VideoNavigator from "@/components/VideoNavigator";

interface PublicVideoItem {
  id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  category: string;
  status: string;
  featured: boolean;
  duration: string;
  views: number;
  likes: number;
  comments: number;
  date: string;
}

export default function Videos() {
  const [videos, setVideos] = useState<PublicVideoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadVideos() {
      try {
        setIsLoading(true);
        const response = await fetch("/api/videos");
        
        if (response.ok) {
          const data = await response.json();
          setVideos(data.videos || []);
        } else {
          console.error("Failed to fetch videos");
        }
      } catch (error) {
        console.error("Error loading videos:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadVideos();
  }, []);

  return (
    <div className="min-h-screen">
      <PageHero
        title="Videos"
        subtitle={
          isLoading
            ? "Discover inspiring stories from our work across Rwanda"
            : "Watch stories of transformation, hope, and empowerment from across Rwanda"
        }
        image="/images/image_30.jpeg"
        imageAlt="ADTS Rwanda video stories"
      />

      {/* Embedded YouTube */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="OUR FEATURED VIDEOS" className="mb-10" />

            {isLoading ? (
              <div aria-busy="true">
                <div className="aspect-video w-full animate-pulse rounded-2xl bg-muted" />
                <p className="mt-6 text-center text-muted-foreground">Loading videos...</p>
              </div>
            ) : (
              <VideoNavigator videos={videos} />
            )}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              title="Want to Share Your Story?"
              intro="If you've been impacted by ADTS Rwanda's programs and would like to share your testimony, we'd love to hear from you."
              className="mb-9"
            />
            <a
              href="mailto:rwandaadts@gmail.com?subject=Video Testimony"
              className="btn btn-primary"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
