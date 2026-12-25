"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronLeft, FiChevronRight, FiFolder } from "react-icons/fi";

type NavLink = { label: string; href: string };

const NAV_LINKS: NavLink[] = [
  { label: "Skills", href: "/skill" },
  { label: "About Me", href: "/about" },
  { label: "Education", href: "/education" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contract" },
];

const normalize = (path: string) =>
  path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;

function PageLink({
  direction,
  page,
}: {
  direction: "prev" | "next";
  page: NavLink;
}) {
  const isPrev = direction === "prev";
  const Chevron = isPrev ? FiChevronLeft : FiChevronRight;

  return (
    <Link
      href={page.href}
      aria-label={`${isPrev ? "Previous" : "Next"} page: ${page.label}`}
      className={`group flex min-h-11 max-w-full min-w-0 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--heading-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] active:scale-95 ${
        isPrev
          ? "justify-self-start"
          : "flex-row-reverse justify-self-end text-right"
      }`}
    >
      <Chevron
        aria-hidden="true"
        className={`h-5 w-5 shrink-0 text-[var(--heading-accent)] transition-transform duration-300 ${
          isPrev
            ? "group-hover:-translate-x-0.5"
            : "group-hover:translate-x-0.5"
        }`}
      />
      <span className="min-w-0">
        <span className="hidden text-xs text-[var(--muted)] sm:block">
          {isPrev ? "Previous" : "Next"}
        </span>
        <span className="block truncate text-sm font-medium">{page.label}</span>
      </span>
    </Link>
  );
}

export default function PageNavigation() {
  const pathname = normalize(usePathname() ?? "/");
  const lastIndex = NAV_LINKS.length - 1;

  const currentIndex = NAV_LINKS.findIndex(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  );

  const prevPage =
    currentIndex === -1
      ? NAV_LINKS[lastIndex]
      : NAV_LINKS[(currentIndex - 1 + NAV_LINKS.length) % NAV_LINKS.length];
  const nextPage =
    currentIndex === -1
      ? NAV_LINKS[0]
      : NAV_LINKS[(currentIndex + 1) % NAV_LINKS.length];

  const onProjects =
    pathname === "/projects" || pathname.startsWith("/projects/");

  return (
    <nav
      aria-label="Page navigation"
      className="relative z-20 border-t border-[var(--border)] bg-[var(--bg)] lg:hidden"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-5 sm:px-6">
        <PageLink direction="prev" page={prevPage} />

        {onProjects ? (
          <span aria-hidden="true" />
        ) : (
          <Link
            href="/#projects"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-[var(--accent-text)] transition-all duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] active:scale-95 sm:px-6 sm:py-3"
          >
            <FiFolder
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
            />
            View Projects
          </Link>
        )}

        <PageLink direction="next" page={nextPage} />
      </div>
    </nav>
  );
}
