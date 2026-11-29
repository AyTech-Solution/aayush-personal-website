
import { ArrowUp, Heart } from "lucide-react";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-theme">
      <div className="container-custom flex flex-col items-center justify-between gap-5 py-8 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-bold">
            Aayush <span className="text-[var(--primary)]">Kumawat.</span>
          </p>

          <p className="mt-1 text-xs text-muted">
            Computer Science Student · Technology Enthusiast
          </p>
        </div>

        <p className="flex items-center gap-1 text-xs text-muted">
          © {currentYear} Aayush Kumawat. Made with
          <Heart size={13} className="fill-red-500 text-red-500" />
        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-theme transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
