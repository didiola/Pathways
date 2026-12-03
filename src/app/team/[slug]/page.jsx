import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { FaInstagram, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { getTeamMember, teamMembers } from "../team-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return teamMembers.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = getTeamMember(slug);
  if (!member) return {};
  return {
    title: `${member.name} | Future Pathways Development`,
    description: member.bio[0],
  };
}

const platforms = [
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedin },
  { key: "instagram", label: "Instagram", icon: FaInstagram },
  { key: "x", label: "X (Twitter)", icon: FaXTwitter },
  { key: "youtube", label: "YouTube", icon: FaYoutube },
];

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const member = getTeamMember(slug);
  if (!member) notFound();

  const socials = platforms.filter(({ key }) => member.socials[key]);

  return (
    <div className="md:mt-[10rem] mt-[5rem]">
      <section className="md:py-16 py-6 border-b-1 border-gray-300">
        <div className="max-w-5xl md:mx-18 mx-6">
          <Link
            href="/about#our-team"
            className="group mb-6 inline-flex items-center gap-2 text-sm font-medium text-green-700 hover:underline underline-offset-4"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1"
            />
            Back to Our Team
          </Link>
          <h1 className="md:text-7xl text-4xl font-bold leading-tight">{member.name}.</h1>
          <p className="mt-3 text-lg text-gray-600 md:text-xl">{member.title}</p>
        </div>
      </section>

      <nav aria-label="Breadcrumb" className="max-w-6xl md:mx-auto mx-6 px-1 py-4 text-sm text-gray-500">
        <Link href="/">Home</Link>
        <span aria-hidden="true">→</span>
        <Link href="/about"> About Us</Link>
        <span aria-hidden="true">→</span>
        <Link href="/about#our-team"> Our Team</Link>
        <span aria-hidden="true">→</span>
        <span className="text-black font-medium" aria-current="page">
          {" "}
          {member.name}
        </span>
      </nav>

      <section className="max-w-6xl md:mx-auto mx-6 px-1 pt-6 pb-16 md:pt-10 md:pb-24">
        <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <div className="md:sticky md:top-10 md:self-start">
            <div className="overflow-hidden rounded-xl shadow-lg">
              <Image
                src={member.image}
                alt={`Portrait of ${member.name}, ${member.title}`}
                placeholder="blur"
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-square w-full object-cover"
              />
            </div>

            {socials.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-3 text-sm font-semibold text-gray-600">
                  Connect with {member.name.split(" ")[0]}
                </h2>
                <ul className="flex flex-wrap gap-3">
                  {socials.map(({ key, label, icon: Icon }) => (
                    <li key={key}>
                      <a
                        href={member.socials[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on ${label} (opens in a new tab)`}
                        title={label}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff9ed] text-[#1f1f1f] transition-colors duration-300 hover:bg-green-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                      >
                        <Icon size={18} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <article>
            <h2 className="text-2xl font-semibold md:text-3xl">About {member.name.split(" ")[0]}</h2>
            <div className="mt-6 space-y-6 text-base leading-8 text-[#231F20] md:text-lg md:leading-9">
              {member.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
