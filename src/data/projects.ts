import type { Project } from "./types";

export const projectCategories = ["All", "Web Development", "Robots and Auton", "Other"];

export const projects: Project[] = [
  {
    id: "innofunds",
    title: "InnoFunds",
    category: "Web Development",
    image: "/images/project-1.jpg",
    link: "https://innovation-for-impact-fintech.vercel.app",
    sourceUrl: "https://github.com/Innovation-for-Impact/FinTech",
    demoUrl: "https://innovation-for-impact-fintech.vercel.app",
    demoLabel: "View Demo",
    description:
      "InnoFunds is a web app for students to track their money and budget with their friends for trips, outings, and anything else.",
    tags: ["Technology Used: HTML, CSS, JavaScript, Python", "Key Features: User Authentication, API Integration"],
  },
  {
    id: "twitter-check",
    title: "Twitter Check",
    category: "Web Development",
    image: "/images/project-2.jpg",
    link: "https://github.com/Sartaj21/Get-Checked",
    sourceUrl: "https://github.com/Sartaj21/Get-Checked",
    demoUrl: "https://www.youtube.com/watch?v=v8D7iFGDGlI",
    demoLabel: "View Demo",
    description:
      "A web application to quickly check if tweets were tweeted by a user and if they are factually correct using machine learning.",
    tags: ["Technology Used: Python, HTML, CSS", "Key Features: Classification ML Model, Profile Lookup, Real-time Status"],
  },
  {
    id: "mrover-astar",
    title: "MRover A-STAR Obstacle Path Planning",
    category: "Robots and Auton",
    image: "/images/project-3.jpg",
    link: "https://github.com/umrover/mrover-ros/wiki/Navigation",
    sourceUrl: "https://github.com/umrover/mrover-ros",
    demoUrl: "https://github.com/umrover/mrover-ros/wiki/Navigation",
    demoLabel: "View Demo",
    description:
      "Implementation of the A* algorithm for obstacle path planning, enabling the MRover robot to autonomously locate a water bottle.",
    tags: ["Technology Used: ROS (Robot Operating System), Python", "Key Features: Path Planning, Obstacle Avoidance"],
  },
  {
    id: "birds-argus-ant",
    title: "BIRDS Lab ARGUS Ant Project",
    category: "Robots and Auton",
    image: "/images/project-4.png",
    link: "https://www.birds.eecs.umich.edu",
    demoUrl: "https://www.birds.eecs.umich.edu",
    demoLabel: "BIRDS Lab",
    description: "Programmed and optimized Python code for the embedded software, enabling the robot to climb 16 steps consecutively.",
    tags: ["Technology Used: Robotics, Embedded Systems, C++", "Key Features: Robot Control, Sensor Integration"],
  },
  {
    id: "swe-asb",
    title: "SWE Alternative Spring Break",
    category: "Other",
    image: "/images/project-6.png",
    link: "https://www.sweumich.org/alternative-spring-break",
    demoUrl: "https://www.sweumich.org/alternative-spring-break",
    demoLabel: "Blog Post",
    description:
      "Participation in the Society of Women Engineers (SWE) Alternative Spring Break program, teaching high school and middle school students about STEM and engineering topics.",
    tags: ["Focus: Community Outreach, STEM Engagement", "Key Activities: Volunteering, Workshop Facilitation"],
  },
  {
    id: "umso-tournaments",
    title: "UMSO Tournaments",
    category: "Other",
    image: "/images/project-9.png",
    link: "https://www.umichscioly.org",
    demoUrl: "https://www.umichscioly.org",
    demoLabel: "UMSO Page",
    description:
      "Help coordinate one of the largest state Science Olympiad invitationals in the nation, where high school and middle school students compete and learn about STEM at U-M.",
    tags: ["Focus: Community Outreach, STEM Engagement", "Key Activities: Volunteering, Workshop Facilitation"],
  },
];
