"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

// Contact and social links
type LinkItem = { name: string; href: string; Icon: IconType };

const CONTACTS: LinkItem[] = [
  {
    name: "Email",
    href: "mailto:parthomukherjee582@gmail.com",
    Icon: MdEmail,
  },
  { name: "Phone", href: "tel:+8801778827812", Icon: FaPhoneAlt },
  { name: "WhatsApp", href: "https://wa.me/8801778827812", Icon: FaWhatsapp },
];

const SOCIALS: LinkItem[] = [
  {
    name: "GitHub",
    href: "https://github.com/Partho-Mukherjee2003",
    Icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/partho-mukherjee2005",
    Icon: FaLinkedinIn,
  },
  {
    name: "Twitter (X)",
    href: "https://x.com/Partho_M_2005",
    Icon: FaXTwitter,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/partho.mukherjee.144",
    Icon: FaFacebookF,
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function IconLink({ name, href, Icon }: LinkItem) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      aria-label={name}
      title={name}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--muted)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--heading-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <Icon aria-hidden="true" />
    </a>
  );
}

const Footer = () => {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="border-t border-[var(--border)] bg-[var(--bg)] transition-colors duration-200">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
            {/* Brand */}
            <motion.div variants={fadeUp}>
              <p className="text-lg font-bold tracking-tight text-[var(--text)]">
                Partho Mukherjee
                <span className="text-[var(--accent)]">.</span>
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                Full Stack Web Developer
              </p>
            </motion.div>

            {/* Contact and social icons */}
            <motion.ul
              variants={fadeUp}
              aria-label="Contact and social links"
              className="flex items-center gap-2.5"
            >
              {CONTACTS.map((item) => (
                <li key={item.name}>
                  <IconLink {...item} />
                </li>
              ))}

              <li
                aria-hidden="true"
                className="mx-1 h-5 w-px bg-[var(--border)]"
              />

              {SOCIALS.map((item) => (
                <li key={item.name}>
                  <IconLink {...item} />
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Copyright */}
          <motion.div
            variants={fadeUp}
            className="mt-5 border-t border-[var(--border)] py-4 text-center"
          >
            <p className="text-xs text-[var(--muted)]">
              © 2026 Partho Mukherjee. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      </footer>
    </MotionConfig>
  );
};

export default Footer;
