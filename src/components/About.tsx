
import {
  Lightbulb,
  Target,
  Rocket,
  BookOpen,
} from "lucide-react";

const highlights = [
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Always exploring new technologies and improving my technical skills.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "Interested in turning ideas into practical and meaningful solutions.",
  },
  {
    icon: Rocket,
    title: "Building Projects",
    description:
      "Learning through hands-on projects and experimenting with new tools.",
  },
  {
    icon: Target,
    title: "Goal Oriented",
    description:
      "Focused on growing as a developer and creating useful digital experiences.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="mb-12 max-w-2xl">
          <p className="section-label">GET TO KNOW ME</p>
          <h2 className="section-title">About Me</h2>
          <p className="mt-5 leading-8 text-muted">
            I'm a Computer Science student with an interest in web development,
            software, and emerging technologies. I believe in learning by
            building, experimenting, and solving real-world problems.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="card group p-6 transition duration-300 hover:-translate-y-1"
              >
                <div className="mb-5 text-[var(--primary)] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={28} strokeWidth={1.8} />
                </div>

                <h3 className="mb-2 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
