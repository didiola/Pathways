import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

// With `href`, the whole card (photo and name) links to the person's profile.
export default function TeamCard({ name, title, imgSrc, href, linkedinUrl }) {
  const photo = (
    <div className="relative h-96 w-full overflow-hidden">
      {imgSrc ? (
        <Image
          src={imgSrc}
          alt={href ? `Photo of ${name}` : name}
          fill
          sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain transition-transform duration-300 motion-safe:group-hover:scale-105"
        />
      ) : (
        <div className="bg-gray-200 w-full h-full rounded-xl z-0 " />
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={`${name}, ${title}: view profile`}
        className="w-full block group overflow-hidden rounded-xl shadow-lg transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700"
      >
        {photo}
        <div className="p-3 bg-white flex items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-lg group-hover:underline underline-offset-4">{name}</h3>
            <p className="text-sm text-gray-600">{title}</p>
          </div>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff9ed] text-black transition-colors duration-300 group-hover:bg-green-700 group-hover:text-white"
          >
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <div className="w-full relative group overflow-hidden rounded-xl shadow-lg">
      {photo}
      <div className="p-3 bg-white flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">{name}</h3>
          <p className="text-sm text-gray-500">{title}</p>
        </div>
        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on LinkedIn`}
            className="text-gray-500 hover:text-[#0077B5]"
          >
            <FaLinkedin size={20} />
          </a>
        )}
      </div>
    </div>
  );
}
