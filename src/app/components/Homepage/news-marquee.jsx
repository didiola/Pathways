import Image from "next/image";
import styles from "./news-marquee.module.css";

// Horizontal, continuously scrolling row of press logos. Pauses on hover or
// keyboard focus; static and wrapped for users who prefer reduced motion.
export default function NewsMarquee({ logos }) {
  return (
    <div className={`${styles.marquee} mt-8 md:mt-20`}>
      <div className={styles.track}>
        <LogoList logos={logos} />
        <LogoList logos={logos} duplicate />
      </div>
    </div>
  );
}

function LogoList({ logos, duplicate = false }) {
  return (
    <ul
      className={`flex shrink-0 ${duplicate ? styles.duplicate : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {logos.map((logo) => (
        // Spacing sits inside each item (not as a flex gap) so both copies are
        // exactly the same width and the -50% loop point lines up.
        <li key={logo.alt} className="shrink-0 pr-4 py-2 md:pr-10">
          <div className="flex h-16 w-48 items-center justify-center rounded-lg border border-[#d9d1c2] bg-[#fff9ed] px-6 md:h-36 md:w-72 md:rounded-2xl md:px-10">
            <Image
              src={logo.src}
              alt={duplicate ? "" : logo.alt}
              loading="eager"
              sizes="(min-width: 768px) 208px, 144px"
              className="max-h-10 w-auto max-w-full object-contain md:max-h-20"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
