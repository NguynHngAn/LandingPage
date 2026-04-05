import { Briefcase } from "lucide-react";

const duties = [
  "Installed and configured network devices for individual customers and small businesses",
  "Checked connections and troubleshot network issues on-site",
  "Supported users with PCs, phones, and basic network devices",
  "Maintained devices and network infrastructure for stable operation",
  "Coordinated with relevant departments to receive and resolve technical support requests",
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-surface">
      <div className="max-w-4xl mx-auto px-6">
        <div className="reveal mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            Experience
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Work history
          </h2>
        </div>

        <div className="reveal">
          <div className="relative rounded-xl border border-subtle bg-card p-8 shadow-card">
            {/* Header */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Briefcase size={22} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Broadband Network Technician
                </h3>
                <p className="text-sm text-muted-foreground">
                  ACT Telecommunications Joint Stock Company
                </p>
              </div>
            </div>

            {/* Duties */}
            <ul className="space-y-3">
              {duties.map((d, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-secondary-foreground/70">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
