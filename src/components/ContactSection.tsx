import { Mail, Phone, Github, Linkedin } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "nguyenhongan.tphcm@gmail.com",
    href: "mailto:nguyenhongan.tphcm@gmail.com",
  },
  { icon: Phone, label: "0854 322 366", href: "tel:0854322366" },
  {
    icon: Github,
    label: "github.com/NguynHngAn",
    href: "https://github.com/NguynHngAn",
  },
  { icon: Linkedin, label: "LinkedIn (coming soon)", href: "#" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="reveal mb-16 text-center">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            Contact
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Let's connect
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">
            I'm actively looking for junior IT Helpdesk / IT Support
            opportunities. Feel free to reach out.
          </p>
        </div>

        <div className="reveal-stagger grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {contactLinks.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="reveal-child flex items-center gap-4 rounded-xl border border-subtle bg-card p-5 shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                <c.icon size={18} />
              </div>
              <span className="text-sm text-secondary-foreground/70 group-hover:text-foreground transition-colors">
                {c.label}
              </span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal mt-16 text-center">
          <a
            href="mailto:nguyenhongan.tphcm@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:brightness-110 transition-all shadow-card"
          >
            <Mail size={16} />
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
