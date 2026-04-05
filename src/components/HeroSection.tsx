import { ArrowDown, FolderOpen, Mail, Download } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 60% 40%, hsl(200 45% 52% / 0.08) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-noise" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-5 gap-12 items-center">
        {/* Text — 3 cols */}
        <div className="md:col-span-3 space-y-8">
          <div className="space-y-4">
            <p className="text-sm font-medium tracking-widest uppercase text-primary">
              IT Helpdesk · IT Support
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-foreground">
              Nguyễn
              <br />
              Hồng Ân
            </h1>
            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-secondary-foreground/70">
              Software Engineering graduate with hands-on field experience in
              technical support, network setup, troubleshooting, and end-user
              assistance — ready to contribute to IT Helpdesk operations.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#project"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:brightness-110 transition-all shadow-card"
            >
              <FolderOpen size={16} />
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-subtle bg-secondary text-secondary-foreground font-medium text-sm hover:bg-muted transition-all"
            >
              <Mail size={16} />
              Contact Me
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-subtle text-muted-foreground font-medium text-sm hover:text-foreground hover:border-primary/40 transition-all"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>
        </div>

        {/* Image placeholder — 2 cols */}
        <div className="md:col-span-2 flex justify-center">
          <div className="relative">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl bg-surface-raised border border-subtle shadow-elevated overflow-hidden flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">HÂ</span>
                </div>
                <p className="text-xs text-muted-foreground">Profile Photo</p>
              </div>
            </div>
            {/* Decorative glow */}
            <div className="absolute -inset-4 rounded-3xl bg-primary/5 blur-2xl -z-10" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground">
        <ArrowDown size={20} />
      </div>
    </section>
  );
}
