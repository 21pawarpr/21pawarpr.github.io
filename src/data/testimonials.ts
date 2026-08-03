import type { ClientOrg, Testimonial } from "./types";

export const testimonials: Testimonial[] = [
  {
    name: "Siva M.",
    org: "General Motors",
    avatar: "/images/avatar-1.png",
    date: "2024-08-13",
    text: "Prabhleen, I appreciate your quick learning in the new test environment, taking ownership, and demonstrating hard work and dedication. Your contributions have been invaluable.",
  },
  {
    name: "Andrew O.",
    org: "Blue Origin",
    avatar: "/images/avatar-5.png",
    date: "2025-08-10",
    text: "Prabhleen was able to take initiative in the project and make decisions on library and tool selection. She worked with multiple teams and coordinated various requests for her tooling. She took extreme ownership of her project and was able to deliver a tool to the Avionics team.",
  },
];

export const clients: ClientOrg[] = [
  { name: "MRover", logo: "/images/logo-1-color.png", url: "https://mrover.org" },
  { name: "Innovation for Impact", logo: "/images/logo-2-color.png", url: "https://innovation-for-impact.github.io" },
  { name: "UM Science Olympiad", logo: "/images/logo-3-color.png", url: "https://www.umichscioly.org" },
  { name: "U-M CSE", logo: "/images/logo-4-color.png", url: "https://cse.engin.umich.edu" },
  { name: "U-M SWE", logo: "/images/logo-5-color.png", url: "https://www.sweumich.org" },
  { name: "U-M Library", logo: "/images/logo-6-color.png", url: "https://www.lib.umich.edu" },
];
