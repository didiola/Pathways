import ayokunnu from "../assets/image/ayokunnu.jpeg";
import arinola from "../assets/image/addo.jpg";

// Team profiles shown on the About page and at /team/[slug].
// `socials` keys: linkedin, instagram, x, youtube. Leave a platform out to
// hide its icon.
export const teamMembers = [
  {
    slug: "ayokunnu-ojeniyi",
    name: "Ayokunnu Ojeniyi",
    title: "Founder, FPDI",
    image: ayokunnu,
    bio: [
      "Ayokunnu Ojeniyi is a public policy expert, entrepreneur, and nation-builder with over a decade of experience driving systems-level reform across Nigeria's public and private sectors. He believes, unapologetically, that Nigeria can work, and has spent his career making that belief actionable.",
      "As Project Manager at the Presidential Enabling Business Environment Council (PEBEC) and Technical Adviser in the Office of the Vice President, he was instrumental in reforms that moved Nigeria up 39 places on the World Bank's Ease of Doing Business Index, one of the most significant jumps in the country's history. That work touched everything from business registration and land documentation to digital public services and MSME credit access.",
      "With a track record spanning multimillion-dollar reform programmes across North and West Africa, Ayokunnu is known for blending policy intelligence with on-the-ground execution. His expertise sits at the intersection of public policy, product management, and business climate reform, with a particular focus on making government work better for the people it serves.",
      "He is Managing Partner at Reverso Business Services, a boutique advisory firm focused on public sector reform and governance, and Founder of the Future Pathways Development Initiative (FPDI), a Pan-African for-impact organisation equipping young Nigerians to co-create better policies and lead public sector transformation.",
      "Ayokunnu continues to advise development agencies, state governments, and reform-focused institutions across the continent. His north star remains the same: building a functional Nigeria from the inside out.",
    ],
    socials: {
      linkedin: "https://www.linkedin.com/in/ayokunnu-ojeniyi/",
      instagram: "https://www.instagram.com/ayokunnuojeniyi/",
      x: "https://x.com/AyoOjeniyi",
      youtube: "https://www.youtube.com/@Ayokunnuojeniyi",
    },
  },
  {
    slug: "arinola-addo-daniel",
    name: "Arinola Addo Daniel",
    title: "Executive Director, FPDI",
    image: arinola,
    bio: [
      "Arinola Addo Daniel is a dynamic strategist, operations leader, and public policy advocate whose work sits at the intersection of governance, technology, leadership development, and social impact. With a multidisciplinary career spanning strategy consulting, technology, operations management, entrepreneurship development, and public policy, he has built a reputation for driving transformative initiatives that create sustainable impact across West Africa and East Africa.",
      "Currently serving as the Executive Director of the Future Pathways Development Initiative (FPDI), Arinola leads efforts focused on governance reforms, citizen engagement, and policy innovation. Under his leadership, FPDI is building one of Nigeria's largest communities of emerging policymakers across tertiary institutions in all six geopolitical zones, empowering young leaders to participate meaningfully in shaping public policy and national development.",
      "Beyond his policy work, Arinola served as Country Manager at SeedDEV, where he championed digital literacy, STEM education, and technology empowerment initiatives that have equipped thousands of young Africans with future-ready skills. His work has contributed significantly to expanding access to digital opportunities for underserved communities while fostering innovation and economic inclusion.",
      "With extensive experience in operational leadership, project execution, and ecosystem development, Arinola has previously held leadership positions with organizations including Milsat Technologies, Akure Tech Hub, Emerging Communities, AIESEC, and Future Academy Africa. A passionate advocate for Africa's future, Arinola believes in the power of collaboration between governments, private sector organizations, development institutions, and young people to drive sustainable transformation.",
      "Arinola holds a background in Computer Engineering from the Federal University of Technology, Akure, and has further strengthened his business and leadership expertise through executive programs at Tekedia Institute and Lagos Business School. He is also a Global Youth Ambassador with Theirworld and continues to contribute actively to initiatives advancing youth leadership, education, and public policy across Africa.",
    ],
    socials: {
      linkedin: "https://www.linkedin.com/in/arinoladaniel/",
      instagram: "https://www.instagram.com/arinoladaniel_/",
      x: "https://x.com/arinoladaniel_",
      youtube: "https://www.youtube.com/@arinolaaddodaniel",
    },
  },
];

export function getTeamMember(slug) {
  return teamMembers.find((member) => member.slug === slug);
}
