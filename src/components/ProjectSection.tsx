import { ExternalLink, Github } from "lucide-react";

const techStack = [
  "C#",
  "ASP.NET Core 8",
  "MVC",
  "SQL Server",
  "Entity Framework Core",
  "ASP.NET Core Identity",
  "AWS",
];

const highlights = [
  "Built an e-commerce bookstore website with full user management and order flow",
  "Developed email handling, product image management features",
  "Applied Repository Pattern and Entity Framework Core",
  "Participated in deployment and publishing with exposure to AWS",
];

export default function ProjectSection() {
  return (
    <section id="project" className="py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="reveal mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            Featured Project
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            BulkyWeb Bookstore
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">Team Project · Software Developer</p>
        </div>

        <div className="reveal rounded-xl border border-subtle bg-card p-8 shadow-card space-y-6">
          <ul className="space-y-3">
            {highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-secondary-foreground/70">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {techStack.map((t) => (
              <span
                key={t}
                className="px-3 py-1 text-xs font-medium rounded-full border border-subtle bg-muted text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <a
              href="https://github.com/NguynHngAn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:brightness-110 transition-all shadow-card"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-subtle text-muted-foreground text-sm font-medium hover:text-foreground hover:border-primary/40 transition-all"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
