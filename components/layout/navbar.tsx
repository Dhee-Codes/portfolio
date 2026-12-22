"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ModeToggle } from "../ui/mode-toggle";
import { Logo } from "../logo";
import { DownloadBtn } from "../ui/button";

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Tech Stack", href: "/#tech-stack" },
  { label: "Contact", href: "/#contact" },
];

const linkClass =
  "text-foreground hover:text-primary transition-colors duration-300 font-medium px-3 py-2";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    router.push("/");
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-card/60">
        <nav className="flex justify-between items-center gap-8 px-6 md:px-16 py-4 md:py-6">
          <Link href="/" onClick={handleHomeClick}>
            <Logo className="w-32 md:w-45 h-auto" />
          </Link>

          {isHome && (
            <ul className="hidden md:flex flex-wrap gap-6 list-none">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="flex justify-center items-center max-sm:gap-4">
            <div className="flex items-center gap-4">
              <DownloadBtn
                href="/docs/Divine_E._Obiorah.pdf"
                label="Resume"
                hideLabel
                className="hidden md:flex bg-transparent text-foreground border px-6! py-2!"
              />
              {!isHome && (
                <DownloadBtn
                  href="/docs/Divine_E._Obiorah.pdf"
                  label="Resume"
                  hideLabel
                  className="md:hidden bg-transparent text-foreground border"
                />
              )}
              <ModeToggle />
            </div>

            {isHome && (
              <button
                className="md:hidden"
                onClick={() => setIsOpen(true)}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                aria-label="Open menu"
              >
                <Menu className="size-8 p-1 rounded-lg hover:border hover:border-primary hover:text-primary transition-colors" />
              </button>
            )}
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        inert={isOpen ? undefined : true}
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-100 flex flex-col bg-background md:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4">
          <Link
            href="/"
            onClick={(e) => {
              setIsOpen(false);
              handleHomeClick(e);
            }}
          >
            <Logo className="w-32 h-auto" />
          </Link>

          <button onClick={() => setIsOpen(false)} aria-label="Close menu">
            <X className="size-8 p-1 rounded-lg hover:border hover:border-primary hover:text-primary transition-colors" />
          </button>
        </div>

        <div className="space-y-16 px-8 mt-16">
          <ul className="flex-1 flex flex-col gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${linkClass} text-2xl`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <DownloadBtn
            href="/docs/Divine_E._Obiorah.pdf"
            label="Resume"
            className="bg-transparent text-foreground border px-6! py-2!"
          />
        </div>
      </div>
    </>
  );
}
