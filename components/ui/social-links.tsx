import { Facebook, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-2">
      <Link
        href="https://www.facebook.com/share/17snSoCL1B/"
        className="bg-foreground text-secondary p-1.5 rounded-full hover:opacity-80 transition-opacity"
      >
        <Facebook size={16} />
      </Link>
      <Link
        href="https://www.instagram.com/blogzenx"
        className="bg-foreground text-secondary p-1.5 rounded-full hover:opacity-80 transition-opacity"
      >
        <Instagram size={16} />
      </Link>
      <Link
        href="#"
        className="bg-foreground text-secondary p-1.5 rounded-full hover:opacity-80 transition-opacity"
      >
        <Linkedin size={16} />
      </Link>
      <Link
        href="https://x.com/blogzenx"
        className="bg-foreground text-secondary p-1.5 rounded-full hover:opacity-80 transition-opacity flex items-center justify-center w-[28px] h-[28px]"
      >
       <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0,0,256,256">
    <g fill="#ffffff">
      <g transform="scale(5.12,5.12)">
        <path d="M6.91992,6l14.2168,20.72656l-14.9082,17.27344h3.17773l13.13867,-15.22266l10.44141,15.22266h10.01367l-14.87695,-21.6875l14.08008,-16.3125h-3.17578l-12.31055,14.26172l-9.7832,-14.26172z"></path>
      </g>
    </g>
  </svg>
      </Link>
    </div>
  );
};

export default SocialLinks;
