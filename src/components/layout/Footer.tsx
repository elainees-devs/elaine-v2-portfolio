
import Link from "next/link";

const currentYear = new Date().getFullYear();

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/elainees-devs",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © {currentYear} Elaine. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-6">
          {socialLinks.map((social) => (
            <Link
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 transition-colors hover:text-black"
            >
              {social.name}
            </Link>
          ))}
        </div>

        {/* Back to Top */}
        <a
          href="#top"
          className="text-sm font-medium text-gray-700 transition-colors hover:text-black"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
