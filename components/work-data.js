import { FaGithub, FaExternalLinkAlt, FaEye } from "react-icons/fa";
import { FiPackage } from "react-icons/fi";
import { SiGooglechrome, SiTypo3, SiDocker } from "react-icons/si";
import work from "@/data/work.json";

// Content lives in /data/work.json. This module adds the bits JSON can't hold
// (link icons) and a lookup helper.
export const workData = work.items;
export const CATEGORIES = work.categories;
export const BADGE_LABELS = work.badgeLabels;
export const WORK_HEADING = work.heading;
export const WORK_SUBTITLE = work.subtitle;

// Order here = order the icons render in. Add a key in work.json's `links`
// to show that icon; omit it to hide it.
export const LINK_META = {
  github: { icon: FaGithub, label: "GitHub" },
  live: { icon: FaExternalLinkAlt, label: "Live URL" },
  chrome: { icon: SiGooglechrome, label: "Chrome Web Store" },
  packagist: { icon: FiPackage, label: "Packagist" },
  ter: { icon: SiTypo3, label: "TYPO3 TER" },
  docker: { icon: SiDocker, label: "Docker Hub" },
  preview: { icon: FaEye, label: "Preview" },
};
