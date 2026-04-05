export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-surface">
      <div className="max-w-4xl mx-auto px-6">
        <div className="reveal space-y-6">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Practical experience,
            <br />
            professional mindset.
          </h2>
          <div className="space-y-4 text-secondary-foreground/70 leading-relaxed max-w-2xl">
            <p>
              I hold a Bachelor's degree in Software Engineering from Nguyen Tat
              Thanh University (GPA 3.64/4.0) and have spent time in the field as
              a broadband network technician — installing, configuring, and
              troubleshooting network equipment for end users.
            </p>
            <p>
              My career direction is focused on IT Helpdesk and IT Support, where
              I can apply my hands-on experience with PCs, phones, networking
              devices, and user assistance. I'm building competencies in system
              operations, Active Directory, access control, IT asset management,
              and internal support workflows.
            </p>
            <p>
              I value reliability, clear communication, and structured
              problem-solving — qualities I bring to every support interaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
