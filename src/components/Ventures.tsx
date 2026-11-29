
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

const ventures = [
  {
    name: "AyTech Solution",
    type: "Technology Initiative",
    description:
      "A technology-focused initiative exploring digital solutions, innovation, and practical applications of technology.",
    icon: BriefcaseBusiness,
    link: "",
    tags: ["Technology", "Innovation", "Digital Solutions"],
  },
  {
    name: "CS with Aayush",
    type: "Educational Initiative",
    description:
      "An educational initiative focused on helping BTER Polytechnic Computer Science students learn programming and understand technical concepts.",
    icon: GraduationCap,
    link: "https://t.me/CswithAayush",
    tags: ["Education", "Computer Science", "Learning"],
  },
];

export default function Ventures() {
  return (
    <section id="ventures" className="section-padding">
      <div className="container-custom">
        <div className="mb-12">
          <p className="section-label">BEYOND THE CLASSROOM</p>
          <h2 className="section-title">Ventures & Initiatives</h2>
          <p className="mt-4 max-w-2xl leading-8 text-muted">
            Alongside my academic journey, I explore ideas and initiatives
            that connect technology, learning, and real-world impact.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {ventures.map((venture) => {
            const Icon = venture.icon;

            return (
              <article key={venture.name} className="card p-7 sm:p-8">
                <div className="mb-6 text-[var(--primary)]">
                  <Icon size={32} strokeWidth={1.8} />
                </div>

                <p className="text-sm font-medium text-[var(--primary)]">
                  {venture.type}
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {venture.name}
                </h3>

                <p className="mt-4 leading-7 text-muted">
                  {venture.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {venture.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-theme px-3 py-1.5 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {venture.link && (
                  <a
                    href={venture.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
                  >
                    Explore Initiative <ArrowUpRight size={17} />
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-theme p-5">
          <Lightbulb
            className="mt-1 shrink-0 text-[var(--primary)]"
            size={23}
          />
          <p className="text-sm leading-7 text-muted">
            Both initiatives represent my interest in applying technology
            beyond academic learning and creating something useful.
          </p>
        </div>
      </div>
    </section>
  );
}
