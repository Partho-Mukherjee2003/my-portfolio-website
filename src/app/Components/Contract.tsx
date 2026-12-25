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

type ContactItem = {
  label: string;
  value: string;
  href: string;
  Icon: IconType;
};
type SocialItem = { name: string; href: string; Icon: IconType };

const CONTACTS: ContactItem[] = [
  {
    label: "Email",
    value: "parthomukherjee582@gmail.com",
    href: "mailto:parthomukherjee582@gmail.com",
    Icon: MdEmail,
  },
  {
    label: "Phone",
    value: "+880 1778827812",
    href: "tel:+8801778827812",
    Icon: FaPhoneAlt,
  },
  {
    label: "WhatsApp",
    value: "+880 1778827812",
    href: "https://wa.me/8801778827812",
    Icon: FaWhatsapp,
  },
];

const SOCIALS: SocialItem[] = [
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
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function ContactCard({ label, value, href, Icon }: ContactItem) {
  const isExternal = href.startsWith("http");

  return (
    <motion.a
      variants={fadeUp}
      href={href}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className="group/card flex cursor-pointer flex-col items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:p-8"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)] text-2xl text-[var(--accent-text)] transition-transform duration-300 group-hover/card:scale-110">
        <Icon aria-hidden="true" />
      </span>

      <span className="mt-5 text-sm text-[var(--muted)]">{label}</span>
      <span className="mt-1 text-base font-medium break-all text-[var(--text)] transition-colors duration-300 group-hover/card:text-[var(--heading-accent)] sm:text-lg">
        {value}
      </span>
    </motion.a>
  );
}

function SocialLink({ name, href, Icon }: SocialItem) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-lg text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--heading-accent)] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <Icon
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:scale-110"
      />
    </a>
  );
}

const ContractPage = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="relative isolate flex flex-1 items-center overflow-hidden bg-[var(--bg)] py-20 transition-colors duration-200 sm:py-24"
      >
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <motion.div variants={fadeUp} className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              Partho Mukherjee
            </h1>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[var(--accent)]" />
            <p className="mt-4 text-xl font-medium text-[var(--heading-accent)] sm:text-2xl">
              Full Stack Web Developer
            </p>
            <p className="mx-auto mt-4 max-w-md text-base text-[var(--muted)] sm:text-lg">
              Building digital products, brands, and experiences.
            </p>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-14 text-center text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl"
          >
            Get in touch
          </motion.h2>

          <div className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
            {CONTACTS.map((item) => (
              <ContactCard key={item.label} {...item} />
            ))}
          </div>

          <motion.ul
            variants={fadeUp}
            aria-label="Social media"
            className="mt-10 flex items-center justify-center gap-4"
          >
            {SOCIALS.map((item) => (
              <li key={item.name}>
                <SocialLink {...item} />
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </section>
    </MotionConfig>
  );
};

export default ContractPage;
