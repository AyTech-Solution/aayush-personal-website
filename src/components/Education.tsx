
import {
  GraduationCap,
  MapPin,
  CalendarDays,
  School,
} from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container-custom">
        <div className="mb-12">
          <p className="section-label">MY ACADEMIC JOURNEY</p>
          <h2 className="section-title">Education</h2>
          <p className="mt-4 max-w-2xl leading-8 text-muted">
            My academic journey is helping me build a strong foundation in
            computer science and technology.
          </p>
        </div>

        <div className="relative max-w-3xl border-l-2 border-[var(--primary)]/30 pl-7 sm:pl-10 space-y-8">

          {/* Diploma */}
          <div className="relative">
            <div className="absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-[var(--background)] bg-[var(--primary)] sm:-left-[49px]" />

            <div className="card p-6 sm:p-8">
              <div className="mb-5 text-[var(--primary)]">
                <GraduationCap size={30} strokeWidth={1.8} />
              </div>

              <span className="inline-flex rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                Currently Pursuing
              </span>

              <h3 className="mt-4 text-xl font-bold">
                Diploma in Computer Science
              </h3>

              <p className="mt-2 font-medium">
                Government Polytechnic College, Jodhpur
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  3rd Year · 5th Semester
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={16} />
                  Jodhpur, Rajasthan
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-muted">
                Building knowledge in programming, data structures, web
                technologies, and core computer science subjects.
              </p>
            </div>
          </div>

          {/* 10th */}
          <div className="relative">
            <div className="absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-[var(--background)] bg-[var(--primary)] sm:-left-[49px]" />

            <div className="card p-6 sm:p-8">
              <div className="mb-5 text-[var(--primary)]">
                <School size={30} strokeWidth={1.8} />
              </div>

              <span className="inline-flex rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                Completed
              </span>

              <h3 className="mt-4 text-xl font-bold">
                Secondary Education (10th)
              </h3>

              <p className="mt-2 font-medium">
                Vardhman Srikalyan International School
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  2024
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={16} />
                  Jaipur, Rajasthan
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
