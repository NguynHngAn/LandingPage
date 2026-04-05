import { GraduationCap, Award, Languages } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="py-24 sm:py-32 bg-surface">
      <div className="max-w-4xl mx-auto px-6">
        <div className="reveal mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            Education & Certifications
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Credentials
          </h2>
        </div>

        <div className="reveal-stagger grid sm:grid-cols-3 gap-5">
          {/* Degree */}
          <div className="reveal-child rounded-xl border border-subtle bg-card p-6 shadow-card space-y-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <GraduationCap size={20} />
            </div>
            <h3 className="font-semibold text-foreground text-sm">
              Bachelor of Software Engineering
            </h3>
            <p className="text-xs text-muted-foreground">
              Nguyen Tat Thanh University
            </p>
            <p className="text-sm font-semibold text-primary">GPA 3.64 / 4.0</p>
          </div>

          {/* Certifications */}
          <div className="reveal-child rounded-xl border border-subtle bg-card p-6 shadow-card space-y-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Award size={20} />
            </div>
            <h3 className="font-semibold text-foreground text-sm">
              MOS Certification
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Microsoft Office Specialist — Word, Excel, PowerPoint
            </p>
          </div>

          {/* Language */}
          <div className="reveal-child rounded-xl border border-subtle bg-card p-6 shadow-card space-y-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Languages size={20} />
            </div>
            <h3 className="font-semibold text-foreground text-sm">English</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Able to read basic technical documentation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
