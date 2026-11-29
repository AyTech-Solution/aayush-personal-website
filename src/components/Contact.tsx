
import { BriefcaseBusiness, Code2, Send, Mail, ExternalLink } from "lucide-react";

const contactLinks = [
  {
    title: "LinkedIn",
    description: "Connect professionally",
    href: "https://www.linkedin.com/in/aayush-kumar-ags",
    icon: BriefcaseBusiness,
  },
  {
    title: "GitHub",
    description: "Explore my code and projects",
    href: "https://github.com/AyTech_Solution",
    icon: Code2,
  },
  {
    title: "Telegram",
    description: "Connect with me",
    href: "https://t.me/CswithAayush",
    icon: Send,
  },
  {
    title: "Email",
    description: "Send me an email",
    href: "mailto:teamaytech@gmail.com",
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center">
          <p className="section-label mb-3">GET IN TOUCH</p>

          <h2 className="section-title mb-5">Let's Connect</h2>

          <p className="text-muted leading-relaxed mb-10">
            Have an idea, an opportunity, or just want to connect?
            Feel free to reach out through any of the platforms below.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {contactLinks.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                target={item.title === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="card flex items-center gap-4 hover:-translate-y-1 transition-transform"
              >
                <div className="p-3 rounded-xl bg-blue-600/10 text-blue-600">
                  <Icon size={23} />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-muted text-sm">{item.description}</p>
                </div>

                <ExternalLink size={17} className="text-muted" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
