export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-8 shadow-[0_-1px_0_rgba(148,163,184,0.12)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="font-semibold text-blue-900">Sarkari-Kam</span>
          <span className="text-slate-500">
            © 2026 Sarkari-Kam. A Civic Reliability Initiative for Nepal.
          </span>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-slate-500">
            <li>
              <a href="#privacy" className="transition hover:text-blue-900">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" className="transition hover:text-blue-900">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#support" className="transition hover:text-blue-900">
                Contact Support
              </a>
            </li>
            <li>
              <a href="#directory" className="transition hover:text-blue-900">
                Government Directory
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
