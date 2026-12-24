import iwd2026 from "../../assets/image/iwd2026.png";
import iwd2026Hero from "../../assets/image/iwd2026-hero.jpg";
import youth from "../../assets/image/youth.png";
import aiesec from "../../assets/image/aiesec.png";
import publicationHero from "../../assets/image/fdiphoto.png";

export const publications = [
  {
    slug: "iwd-2026",
    title: "IWD 2026",
    articleTitle: "Give to Gain: FPDI's 2026 International Women’s Day Publication",
    image: iwd2026,
    heroImage: iwd2026Hero,
    href: "/works/publications/iwd-2026",
    article: [
      {
        type: "paragraph",
        text: "What does it truly mean to give, and what do we gain as a society when we invest intentionally in women?",
      },
      {
        type: "paragraph",
        text: "To mark International Women’s Day 2026, the Future Pathways Development Initiative (FPDI) is proud to release “Give to Gain” a special publication featuring honest, reflective conversations with women who are shaping policy, business, energy, and governance in Nigeria. This is not a report of speeches; it is a publication of lived experience. Through in-depth conversations with Olubukola Carol Ariyibi, Lolade Alonge, and Solape Sonuga, we explore the foundations they stand on, the doors that were opened for them, the systems they are working to change from within, and what meaningful progress for Nigerian women should look like over the next five years, measured not by conversations, but by outcomes.",
      },
      {
        type: "paragraph",
        text: "From boardrooms where women now run profitable trillion-naira businesses, to the energy sector powering millions of homes, to the legislative rooms where influence is built quietly and deliberately, these stories remind us that progress is possible, but it is never accidental. It requires intentionality, collaboration, and a pipeline of leaders prepared to step in. In his address, our Executive Director, Arinola Addo Daniel, reminds us that the conversation around women should not be confined to women: “When we invest in women, we are not reducing the space available to men. We are expanding the capacity of society. When one person rises, the sky does not become smaller for everyone else. It becomes a little wider.”",
      },
      {
        type: "paragraph",
        text: "At FPDI, we believe Nigeria does not have the luxury of leaving a significant part of its human potential on the table. Africa does not have that luxury. Give to Gain is our invitation to rethink leadership, opportunity, and the kind of society we want to build, one where a child’s future is not predetermined by gender, and where leadership is determined by character, competence, and capacity. We invite you to read, reflect, and share.",
      },
      {
        type: "link",
        text: "Click here to read and download the Full Report.",
        href: "/publications/fpdi-iwd-2026-give-to-gain.pdf",
      },
    ],
    paragraphs: [
      "Last year, something significant happened in Nigeria. Across university campuses in all six geopolitical zones, undergraduate students started writing policy papers for their country.",
    ],
  },
  {
    slug: "2025-national-youth-amb",
    title: "2025 National Youth Amb.",
    image: youth,
    heroImage: publicationHero,
    href: "/works/publications/2025-national-youth-amb",
    paragraphs: [
      "The 2025 National Youth Ambassadors publication captures key insights from youth delegates and outlines practical recommendations for policy and governance engagement.",
      "It documents participant perspectives, leadership outcomes, and proposed pathways for sustained contribution in national development spaces.",
    ],
  },
  {
    slug: "aiesec-partnership",
    title: "Aiesec Partnership",
    image: aiesec,
    heroImage: publicationHero,
    href: "/works/publications/aiesec-partnership",
    paragraphs: [
      "This publication outlines the FPDI and AIESEC collaboration framework, including shared goals for youth leadership, learning exchange, and project-based community impact.",
      "It presents the strategic intent of the partnership and the structure for joint activities, engagement channels, and expected value for participants.",
    ],
  },
];

export function getPublicationBySlug(slug) {
  return publications.find((publication) => publication.slug === slug);
}
