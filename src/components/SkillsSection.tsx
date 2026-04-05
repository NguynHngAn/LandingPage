import { Monitor, Wifi, Headphones, HardDrive, Database } from "lucide-react";

const skillGroups = [
  {
    icon: Monitor,
    title: "Operating Systems",
    skills: ["Windows", "Basic Linux"],
  },
  {
    icon: Wifi,
    title: "Networking",
    skills: ["TCP/IP", "DHCP", "DNS", "Router/Modem", "WiFi", "Basic LAN"],
  },
  {
    icon: Headphones,
    title: "User Support",
    skills: [
      "Microsoft Office",
      "Email",
      "Software Installation",
      "TeamViewer",
      "AnyDesk",
    ],
  },
  {
    icon: HardDrive,
    title: "IT Equipment",
    skills: [
      "PC / Laptop",
      "Peripherals",
      "Installation",
      "Device Checking",
    ],
  },
  {
    icon: Database,
    title: "Data / Software",
    skills: ["Basic Database", "Basic SQL"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            Core Skills
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Technical toolkit
          </h2>
        </div>

        <div className="reveal-stagger grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((g) => (
            <div
              key={g.title}
              className="reveal-child group rounded-xl border border-subtle bg-card p-6 shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <g.icon size={20} />
                </div>
                <h3 className="font-semibold text-foreground">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
