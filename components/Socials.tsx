import type { IconType } from "react-icons";
import {
  RiDownloadLine,
  RiInstagramLine,
  RiGithubLine,
  RiLinkedinLine,
} from "react-icons/ri";

export const socialData: {
  name: string;
  link: string;
  Icon: IconType;
  download?: string;
}[] = [
  {
    name: "Instagram",
    link: "https://www.instagram.com/ulumudin_s",
    Icon: RiInstagramLine,
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/ulumudin-salsabila/",
    Icon: RiLinkedinLine,
  },
  {
    name: "Download CV",
    link: "/CV%20-%20Ulumudin%20Salsabila.pdf",
    Icon: RiDownloadLine,
    download: "CV - Ulumudin Salsabila.pdf",
  },
  {
    name: "Github",
    link: "https://github.com/ulumudinsalsabila/",
    Icon: RiGithubLine,
  },
];

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      {socialData.map((social, i) => (
        <a
          key={i}
          title={social.name}
          href={social.link}
          target={social.download ? undefined : "_blank"}
          rel={social.download ? undefined : "noreferrer noopener"}
          download={social.download}
          className={`${
            social.name === "Github"
              ? "bg-accent rounded-full p-1.25 hover:text-white"
              : "hover:text-accent"
          } transition-all duration-300`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </a>
      ))}
    </div>
  );
};

export default Socials;
