
export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-semibold text-slate-50 mb-3">
              GizeTransit
            </h3>
            <p className="text-sm text-slate-400">
              Moving people and goods with real-time visibility, modern fleets,
              and trusted operations.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-200 tracking-wide mb-3">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-emerald-400">
                  Services
                </a>
              </li>
              <li>
                <a href="#why" className="hover:text-emerald-400">
                  Why GizeTransit
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-emerald-400">
                  How it works
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-200 tracking-wide mb-3">
              Contact
            </h4>
            <ul className="space-y-1 text-sm text-slate-400">
              <li>HQ – Bole, Addis Ababa, Ethiopia</li>
              <li>+251 911 23 45 67</li>
              <li>support@gizetransit.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-200 tracking-wide mb-3">
              Connect
            </h4>
            <div className="flex gap-3 text-slate-400">
              {/* Inline SVG social icons */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 hover:border-emerald-400 hover:text-emerald-400 transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 20V9M18 20V13.5C18 11.567 16.433 10 14.5 10C12.567 10 11 11.567 11 13.5V20M6 6.5C6 7.328 5.328 8 4.5 8C3.672 8 3 7.328 3 6.5C3 5.672 3.672 5 4.5 5C5.328 5 6 5.672 6 6.5Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter / X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 hover:border-emerald-400 hover:text-emerald-400 transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 5L19 19M5 19L13 11L19 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 hover:border-emerald-400 hover:text-emerald-400 transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="4"
                    y="4"
                    width="16"
                    height="16"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle cx="17" cy="7" r="0.9" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} GizeTransit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
