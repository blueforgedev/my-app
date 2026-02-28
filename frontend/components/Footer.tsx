import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12 px-4">
      <div className="container-fluid">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <article className="flex flex-col gap-4">
            <h3 className="text-lg font-bold">MyApp</h3>
            <p className="text-slate-400 text-sm">
              Building amazing applications with semantic HTML5 and Tailwind
              CSS.
            </p>
          </article>

          {/* Quick Links */}
          <nav className="flex flex-col gap-3">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Features
                </Link>
              </li>
            </ul>
          </nav>

          {/* Resources */}
          <nav className="flex flex-col gap-3">
            <h4 className="font-semibold">Resources</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Support
                </a>
              </li>
            </ul>
          </nav>

          {/* Social Links */}
          <nav className="flex flex-col gap-3">
            <h4 className="font-semibold">Follow Us</h4>
            <ul className="flex gap-4">
              <li>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="#"
                  aria-label="GitHub"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <hr className="border-slate-700 my-8" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
          <p>&copy; {currentYear} MyApp. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
