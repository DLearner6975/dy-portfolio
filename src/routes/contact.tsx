import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/contact-form";
import { SectionHeader } from "@/components/ui/section-header";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { Mail, MapPin, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Doran Yilla" },
      {
        name: "description",
        content:
          "Get in touch with Doran Yilla for opportunities, collaborations, or questions.",
      },
      {
        property: "og:title",
        content: "Contact | Doran Yilla",
      },
      {
        property: "og:description",
        content:
          "Get in touch with Doran Yilla for opportunities, collaborations, or questions.",
      },
    ],
  }),
  component: ContactPage,
});

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@doranyilla.com",
    href: "mailto:contact@doranyilla.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Remote / Open to relocation",
    href: undefined,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24-48 hours",
    href: undefined,
  },
];

function ContactPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          description="Have a project, opportunity, or question? Fill out the form below and I'll get back to you as soon as possible."
        />

        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                const card = (
                  <ElevatedCard
                    className="animate-fade-in-up flex items-start gap-4 p-5"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative rounded-xl bg-primary/10 p-3 text-primary shadow-[0_0_20px_-8px_var(--glow)] ring-1 ring-primary/10 backdrop-blur-sm transition-all group-hover:bg-primary/15 group-hover:ring-primary/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="relative">
                      <p className="text-sm font-medium text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="mt-1 font-semibold text-foreground">
                        {item.value}
                      </p>
                    </div>
                  </ElevatedCard>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} className="block">
                    {card}
                  </a>
                ) : (
                  <div key={item.label}>{card}</div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
