import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/ContactSection";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — PT Trimas Sarana Garment Industry" },
      {
        name: "description",
        content:
          "Contact PT Trimas Sarana Garment Industry in Bandung, Indonesia for OEM and ODM garment manufacturing enquiries.",
      },
      { property: "og:title", content: "Contact PT Trimas" },
      {
        property: "og:description",
        content: "Get in touch for OEM and ODM garment manufacturing enquiries.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Page Header */}
      <div className="text-center pt-16 pb-8 bg-slate-50 border-b border-border">
        <h1 className="font-display text-5xl text-navy font-bold tracking-wide">
          Get In Touch
        </h1>
        <p className="mt-4 text-sm text-muted-foreground max-w-md mx-auto font-light">
          Have an enquiry about our garment manufacturing capabilities? Send us a message and our team will contact you.
        </p>
        <div className="mx-auto mt-6 h-0.5 w-16 bg-[#f4a213]" />
      </div>

      {/* Reusable Contact Form & Details Section */}
      <ContactSection />
    </div>
  );
}
