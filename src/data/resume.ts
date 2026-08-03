import type { AwardItem, EducationItem, SkillItem, TimelineGroup } from "./types";

export const education: EducationItem[] = [
  {
    school: "UC San Diego — Jacobs School of Engineering",
    degree: "Master of Science, Computer Science",
    period: "Jul. 2026 — Jun. 2028",
  },
  {
    school: "University of Michigan",
    degree: "B.S.E., Computer Science",
    period: "Jul. 2022 — Apr. 2026",
    details: [
      "EECS 485: Web Systems and Development",
      "EECS 376: Foundations of Computer Science",
      "EECS 388: Computer Security",
      "STATS 315: Statistics and AI",
    ],
  },
  {
    school: "Lansing Community College",
    period: "2021 — 2022",
  },
  {
    school: "Haslett High School",
    degree: "High School Diploma, Computer Science",
    period: "2018 — 2022",
  },
];

export const experience: TimelineGroup[] = [
  {
    org: "Zoox",
    location: "Foster City, CA",
    roles: [{ title: "System Safety Intern", period: "May 2026 — Present" }],
  },
  {
    org: "Blue Origin",
    location: "Kent, WA",
    roles: [
      {
        title: "Avionics Software Intern",
        period: "May 2025 — Aug. 2025",
        bullets: [
          "Developed a mission-critical aerospace startup sequence application managing navigation and flight software",
          "Engineered a Python CLI tool for app manifest generation and validation, orchestrating startup launch sequence procedures",
          "Implemented a C-based component for real-time verification and execution of the application flight software",
        ],
      },
    ],
  },
  {
    org: "Innovation for Impact (IFI)",
    location: "Ann Arbor, MI",
    roles: [
      {
        title: "Development Director",
        period: "Dec. 2023 — Dec. 2025",
        bullets: [
          "Led the strategic planning and execution of the main financial website project, ensuring it aligns with the company's goals and client requirements",
          "Provided guidance and resources for skill development, certification, and professional advancement, fostering a culture of continuous learning",
          "Fostered a collaborative and innovative environment, encouraging knowledge sharing, best practice adoption, and cross-team collaboration",
        ],
      },
      {
        title: "Project Manager",
        period: "Jan. 2025 — Aug. 2025",
      },
    ],
  },
  {
    org: "Trinity Health",
    location: "Ann Arbor, MI",
    roles: [
      {
        title: "Machine Learning Engineer",
        period: "Dec. 2024 — Dec. 2025",
        bullets: [
          "Integrated ML models to analyze specific billing codes, detect anomalies, and streamline compliance with regulation",
          "Conducted extensive research to design a robust Python algorithm, leveraging NLP to detect anomalies",
        ],
      },
    ],
  },
  {
    org: "University of Michigan — EECS Department",
    location: "Ann Arbor, MI",
    roles: [
      {
        title: "EECS 376 Grader",
        period: "Aug. 2025 — May 2026",
      },
      {
        title: "EECS 402 Instructor Aide",
        period: "Dec. 2024 — Dec. 2025",
        bullets: [
          "Conducted weekly discussions to reinforce data structure concepts, ensuring students' comprehension of key principles",
          "Provided one-on-one and group support during office hours, addressing questions and clarifying topics to improve performance",
          "Created interactive materials such as problem-solving exercises to enhance student understanding and engagement",
        ],
      },
      {
        title: "CSE Private Tutor",
        period: "Sept. 2023 — May 2026",
        bullets: [
          "Private tutor for EECS 280, EECS 203, and EECS 183, specializing in data structures, programming, discrete mathematics, and introductory programming concepts",
          "Facilitated learning for individual students to enhance their understanding and proficiency in complex technical subjects",
          "Customized tutoring sessions to meet the specific needs and learning styles of each student",
        ],
      },
    ],
  },
  {
    org: "General Motors",
    location: "Warren, MI",
    roles: [
      {
        title: "Software Engineer",
        period: "May 2024 — Aug. 2024",
        bullets: [
          "Developed automated test scripts for GM's infotainment system, improving test coverage and efficiency for future builds",
          "Collaborated with the Dev QA team to integrate automated testing into the software development, ensuring early detection",
          "Utilized expertise in Python and C++ to create robust and maintainable test scripts, promoting long-term efficiency",
        ],
      },
    ],
  },
  {
    org: "University of Michigan — Library & Career Center",
    location: "Ann Arbor, MI",
    roles: [
      {
        title: "Library HR Assistant",
        period: "Jul. 2022 — Dec. 2024",
        bullets: [
          "Developed efficient and inclusive HR hiring policy for talent acquisition teams' future use",
          "Managed data and records for HR partners using Excel to track and organize information, ensuring quick and accurate retrieval",
        ],
      },
      {
        title: "Information Desk Assistant",
        period: "Jul. 2022 — Dec. 2022",
        bullets: [
          "Clearly articulated University Career Center services to 15 constituents via email, phone and in person per day",
          "Addressed employers' questions for career fairs and scheduled student appointments with career coaches",
          "Evaluated job posting requests from employers for legitimacy",
        ],
      },
    ],
  },
  {
    org: "U-M BIRDS Lab",
    location: "Ann Arbor, MI",
    roles: [
      {
        title: "Research Assistant",
        period: "May 2023 — May 2024",
        bullets: [
          "Conducted research on biologically inspired robotics and dynamical systems as a member of the BIRDS team",
          "Contributed to the development of innovative robotics technologies and systems through hands-on experimentation and testing",
          "Documented research findings and procedures on the BIRDS robotics wiki, ensuring accurate and thorough record-keeping",
        ],
      },
    ],
  },
];

export const organizations: TimelineGroup[] = [
  {
    org: "Society of Women Engineers (SWE)",
    period: "2022 — Present",
    roles: [
      {
        title: "Internal Vice President",
        period: "Mar. 2025 — Present",
        bullets: [
          "Facilitated leadership development and team cohesion for 50+ members through organizing and leading annual leadership retreats and bonding events",
          "Enhanced internal communication and collaboration within SWE by designing and implementing strategic team-building initiatives",
        ],
      },
      {
        title: "CAR Publicity and Professional Development Officer",
        period: "May 2024 — Mar. 2025",
        bullets: [
          "Helped lead a successful Professional Development Day for UMICH engineering students",
          "Organized Corporate Information Sessions, creating strong student-industry connections and increasing internship/job opportunities",
          "Drove women's empowerment initiatives, facilitating workshops and networking events to support female engineering students in industry pursuits",
        ],
      },
    ],
  },
  {
    org: "Michigan Mars Rover (MRover)",
    period: "2022 — 2024",
    roles: [
      {
        title: "Navigation Autonomous Software Engineer",
        period: "Aug. 2023 — Aug. 2024",
        bullets: [
          "Implemented an obstacle avoidance A-STAR algorithm utilizing an occupancy grid",
          "Rigorously tested algorithms by creating different simulation environments with Blender software",
        ],
      },
      {
        title: "Autonomous Systems Software Engineer",
        period: "Sept. 2022 — Mar. 2024",
        bullets: [
          "Implemented new rover state using A-Star algorithm to autonomously locate water bottles, optimizing search path with spiral plotting",
          "Developed a 2D vector path planning algorithm for the rover to traverse through the gate properly, which received 96/100 at the University Robotics Competition",
          "Authored technical reports for wiki documentation for the team's reference and future competitions",
        ],
      },
    ],
  },
  {
    org: "University of Michigan Science Olympiad (UMSO)",
    period: "2022 — Present",
    roles: [
      {
        title: "TEC E-board Member",
        period: "May 2023 — Present",
        bullets: [
          "Work with high school teams to create a national competition for Science Olympiad",
          "Evaluate tests for competitions to ensure high quality questions and tests",
          "Cooperate with other E-board members on logistics of tournaments held at U-M",
        ],
      },
    ],
  },
  {
    org: "BLUElab at the University of Michigan",
    roles: [
      {
        title: "Project Manager",
        period: "Apr. 2023 — Jan. 2024",
        bullets: ["Collaborated with the University of Michigan to develop a comprehensive recycling program for batteries"],
      },
    ],
  },
  {
    org: "BLUELab Metro",
    roles: [
      {
        title: "Software Engineer",
        period: "Sept. 2022 — Aug. 2023",
        bullets: ["Helped develop a safe free-exchange web platform for goods in the University of Michigan community"],
      },
    ],
  },
  {
    org: "Key Club International",
    location: "Mason, MI",
    roles: [{ title: "Michigan District Governor", period: "Feb. 2021 — Feb. 2022" }],
  },
];

export const awards: AwardItem[] = [
  {
    title: "EECS Departmental Outstanding Service Award",
    text: "Awarded by the University of Michigan EECS department in recognition of outstanding service and contribution to the department community.",
  },
  {
    title: "Society of Women Engineers Rising Collegiate Award",
    period: "Jul. 2024",
    text: "Honors an undergraduate SWE collegiate member with less than two (2) years of SWE collegiate involvement who has made an outstanding contribution to SWE, other engineering organizations, the community, and their campus.",
  },
  {
    title: "Michigander EV Scholar",
    period: "Jan. 2024",
    text: "An ambitious scholarship initiative for enterprising engineering majors with a passion for the rapidly evolving electric vehicle (EV) and mobility sector.",
  },
  {
    title: "University of Michigan College of Engineering Dean's List",
    period: "Apr. 2023 — Apr. 2026",
    text: "Recognizes students who have achieved a grade point average of 3.5 or higher.",
  },
  {
    title: "University of Michigan Regent Scholar",
    period: "Aug. 2022",
    text: "Awarded to incoming students recognized for outstanding academic achievement.",
  },
  {
    title: "Girl Scout Gold Award",
    text: "The highest achievement in Girl Scouting, recognizing a sustainable, high-impact community service project.",
  },
];

export const skills: SkillItem[] = [
  { name: "C++", percent: 90 },
  { name: "Python", percent: 85 },
  { name: "HTML/CSS/JS", percent: 75 },
  { name: "Machine Learning / AI", percent: 70 },
];
