"use client";

import type React from "react";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/cta-band";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Clock,
  MapPin,
  Phone,
  Mail,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useEffect } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  // TEMP DEBUG (user-visible): determine whether NEXT_PUBLIC_EMAILJS_* were inlined at build time
  const _emailjs_service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const _emailjs_template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const _emailjs_key =
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ||
    process.env.NEXT_PUBLIC_EMAILJS_USER_ID;
  const _emailjs_all_set = Boolean(
    _emailjs_service && _emailjs_template && _emailjs_key
  );


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form data before proceeding
    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setSubmitStatus("error");
      setStatusMessage("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const errorMessage =
          (data && data.error) ||
          "Failed to send message. Please try again later.";
        setSubmitStatus("error");
        setStatusMessage(errorMessage);
        return;
      }

      setSubmitStatus("success");
      setStatusMessage(
        "Thank you! Your message was sent. We will get back to you soon."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Contact form submit error:", error);
      setSubmitStatus("error");
      setStatusMessage(
        "Failed to send message. Please try again later or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Map initialization (client-only) — removed because the dynamic-import useEffect below performs Leaflet setup.
  useEffect(() => {
    // Intentionally left blank: the dynamic-import useEffect that follows initializes Leaflet and the map.
  }, []);
  // Map initialization (client-only) — dynamically import Leaflet inside an async init
  useEffect(() => {
    let map: any = null;
    let cssLink: HTMLLinkElement | null = null;

    const init = async () => {
      if (typeof window === "undefined") return;
      const container = document.getElementById(
        "adts-map"
      ) as HTMLElement | null;
      if (!container) return;
      if ((container as any).__mapInitialized) return;

      // Inject Leaflet CSS from CDN if not already present
      if (!document.querySelector("link[data-leaflet]")) {
        cssLink = document.createElement("link");
        cssLink.rel = "stylesheet";
        cssLink.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        cssLink.setAttribute("data-leaflet", "true");
        document.head.appendChild(cssLink);
      }

      // dynamic import of leaflet (client only)
      const mod = await import("leaflet");
      const L = (mod && (mod as any).default) || mod;

      map = L.map(container, { scrollWheelZoom: false }).setView(
        [-1.9596, 30.0605],
        13
      );
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(map);

      // Try to geocode address and show a circle marker; fall back on Muhima coords
      try {
        const address = "Kinyinya, KG 380 St 7, Kigali, Rwanda";
        const q = encodeURIComponent(address);
        const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`;
        const res = await fetch(url, { headers: { "Accept-Language": "en" } });
        const json = await res.json();
        if (Array.isArray(json) && json.length > 0) {
          const lat = parseFloat(json[0].lat);
          const lon = parseFloat(json[0].lon);
          map.setView([lat, lon], 16);
          const circle = L.circleMarker([lat, lon], {
            radius: 8,
            color: "#0f4c8a",
            fillColor: "#0f4c8a",
            fillOpacity: 0.9,
          }).addTo(map);
          circle
            .bindPopup("<b>ADTS Rwanda</b><br/>Kinyinya, KG 380 St 7")
            .openPopup();
        } else {
          const circle = L.circleMarker([-1.9596, 30.0605], {
            radius: 8,
            color: "#0f4c8a",
            fillColor: "#0f4c8a",
            fillOpacity: 0.9,
          }).addTo(map);
          circle
            .bindPopup("<b>ADTS Rwanda</b><br/>Muhima, Nyarugenge District")
            .openPopup();
        }
      } catch (e) {
        console.warn("Geocoding failed, falling back to fixed coords", e);
        const circle = L.circleMarker([-1.9596, 30.0605], {
          radius: 8,
          color: "#0f4c8a",
          fillColor: "#0f4c8a",
          fillOpacity: 0.9,
        }).addTo(map);
        circle
          .bindPopup("<b>ADTS Rwanda</b><br/>Muhima, Nyarugenge District")
          .openPopup();
      }

      (container as any).__mapInitialized = true;
    };

    init();

    return () => {
      try {
        if (map) map.remove();
      } catch (e) {
        // ignore
      }
      if (cssLink && cssLink.parentNode)
        cssLink.parentNode.removeChild(cssLink);
    };
  }, []);

  return (
    <div className="flex flex-col">
      <PageHero
        title="CONTACT US"
        subtitle="Get in touch with us to learn more about our work or get involved"
        image="/images/image_17.jpeg"
        imageAlt="Children learning in Rwanda"
        imagePosition="center 30%"
      />

      {/* Contact Information & Form */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Contact Information */}
            <div className="lg:col-span-5">
              <span className="rule-gold mb-5" aria-hidden />
              <h2 className="t-h2 mb-6 text-ink">
                GET IN TOUCH
              </h2>
              <p className="mb-10 text-base leading-relaxed text-muted-foreground md:text-[1.0625rem]">
                We'd love to hear from you. Whether you have questions about our
                programs, want to volunteer, or are interested in partnering
                with us, please reach out.
              </p>

              <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
                <li className="flex items-start gap-4 p-6">
                  <div className="icon-badge">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-ink">Our Location</h3>
                    <p className="text-muted-foreground">
                      Kigali, Rwanda
                      <br />
                      Muhima, Nyarugenge District
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 p-6">
                  <div className="icon-badge">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-ink">Phone</h3>
                    <a href="tel:+250788308255" className="text-muted-foreground transition-colors hover:text-primary">
                      +250 788 308 255
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4 p-6">
                  <div className="icon-badge">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-1 font-semibold text-ink">Email</h3>
                    <a href="mailto:rwandaadts@gmail.com" className="break-all text-muted-foreground transition-colors hover:text-primary">
                      rwandaadts@gmail.com
                    </a>
                  </div>
                </li>
              </ul>

              {/* Office Hours */}
              <div className="mt-6 rounded-2xl bg-sand p-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-ink">
                  <Clock className="h-4 w-4 text-gold-text" aria-hidden />
                  Office Hours
                </h3>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex justify-between gap-4">
                    <span>Monday - Friday:</span>
                    <span className="font-medium text-ink">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Saturday - Sunday:</span>
                    <span className="font-medium text-ink">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border bg-white p-7 shadow-[0_30px_60px_-40px_rgba(11,28,48,0.45)] md:p-10">
                <h2 className="t-h2 mb-8 text-ink">
                  SEND US A MESSAGE
                </h2>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <div role="status" className="mb-6 flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <div>
                      <p className="font-medium text-green-800">
                        Message Sent Successfully!
                      </p>
                      <p className="mt-1 text-sm text-green-700">
                        {statusMessage}
                      </p>
                    </div>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div role="alert" className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
                    <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
                    <div>
                      <p className="font-medium text-red-800">
                        Error Sending Message
                      </p>
                      <p className="mt-1 text-sm text-red-700">
                        {statusMessage}
                      </p>
                    </div>
                  </div>
                )}

                {/* Visible debug banner: shows whether EmailJS envs were inlined at build time */}
                {false && !_emailjs_all_set && (
                  <div className="mb-4 p-3 rounded border bg-yellow-50 border-yellow-200 text-yellow-800">
                    Sorry, mail not sent try again later!
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  method="POST"
                  action="#"
                  noValidate
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-ink">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        autoComplete="name"
                        disabled={isSubmitting}
                        className="h-12 bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-ink">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                        autoComplete="email"
                        disabled={isSubmitting}
                        className="h-12 bg-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-ink">Subject *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      required
                      disabled={isSubmitting}
                      className="h-12 bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-ink">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      required
                      disabled={isSubmitting}
                      className="min-h-40 bg-white"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 w-full text-[15px] font-semibold hover:cursor-pointer"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 text-center">
              <span className="rule-gold mx-auto mb-5" aria-hidden />
              <h2 className="t-h2 text-ink">FIND US</h2>
            </div>
            <div className="relative isolate z-0 overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
              <div id="adts-map" style={{ height: 420 }} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="READY TO MAKE AN IMPACT?"
        actions={
          <>
            <a href="mailto:rwandaadts@gmail.com" className="btn btn-gold">Email Us</a>
            <a href="tel:+250788123456" className="btn btn-outline-light">Call Us</a>
          </>
        }
      >
        Join us in our mission to transform lives and empower communities
        across Rwanda
      </CtaBand>
    </div>
  );
}
