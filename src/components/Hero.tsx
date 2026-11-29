
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="section-padding min-h-[85vh] flex items-center">
      <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="section-label mb-4">HELLO, I'M</p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Aayush <span className="text-blue-600">Kumawat.</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-medium mb-5">
            Computer Science Student & Technology Enthusiast
          </h2>

          <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl mb-8">
            I enjoy building digital solutions, exploring new technologies,
            and turning ideas into practical projects.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 mt-12 text-muted hover:text-blue-600 transition"
          >
            Scroll to explore <ArrowDown size={16} />
          </a>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-theme shadow-xl">
            <Image
              src="/images/profile.jpg"
              alt="Aayush Kumawat"
              fill
              sizes="(max-width: 768px) 80vw, 400px"
              priority
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
