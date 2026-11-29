
import {
  Code2,
  ExternalLink,
  Bot,
  Wallet,
} from "lucide-react";

const projects = [
  {
    title: "Botub",
    category: "Bot Creation Platform",
    description:
      "A platform that helps users create bots and integrate them into their websites, making bot creation and deployment easier.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Firebase",
      "Google AI API",
    ],
    link: "https://botub.onrender.com",
    linkLabel: "Live Demo",
    status: "Live Project",
    icon: Bot,
  },
  {
    title: "ClientHub",
    category: "GitHub Reply Automation",
    description:
      "A GitHub application designed to provide predefined replies on Issues and Discussions, helping simplify repetitive communication.",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript"],
    link: "https://github.com/apps/aytech-clienthub",
    linkLabel: "View GitHub App",
    status: "GitHub App",
    icon: Code2,
  },
  {
    title: "Fings",
    category: "Personal Finance Tracker",
    description:
      "A private finance management application developed for a company. It helps users record daily income and expenses, maintain financial records, and track previous and current bank balances.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Firebase",
    ],
    link: "",
    linkLabel: "",
    status: "Private Project",
    icon: Wallet,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <div className="mb-12">
          <p className="section-label">WHAT I'VE BEEN WORKING ON</p>
          <h2 className="section-title">My Projects</h2>
          <p className="mt-4 max-w-2xl leading-8 text-muted">
            A collection of applications and digital solutions
            I've developed using modern web technologies.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.title}
                className="card flex flex-col p-6 transition duration-300 hover:-translate-y-1"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="text-[var(--primary)]">
                    <Icon size={28} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs text-muted">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-theme px-2.5 py-1 text-xs text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-theme pt-4">
                  <span className="text-xs text-muted">
                    {project.status}
                  </span>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
                    >
                      {project.linkLabel}
                      <ExternalLink size={15} />
                    </a>
                  ) : (
                    <span className="text-xs text-muted">
                      Confidential
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
