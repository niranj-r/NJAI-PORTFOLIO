/**
 * Data-driven timeline categories and entries for the Roles / Journey page.
 * Entries within each category are ordered in reverse chronological order
 * (most recent / ongoing first). Update titles, institutions, durations,
 * and highlights below to keep your journey current.
 */

export const ROLE_CATEGORIES = [
  {
    id: 'education',
    label: 'Education',
    eyebrow: 'ACADEMIC QUALIFICATIONS',
    summary: 'Formal degrees, foundational coursework, and academic milestones.',
  },
  {
    id: 'professional',
    label: 'Professional Experience',
    eyebrow: 'EMPLOYMENT & PRACTICE',
    summary: 'Engineering, UI/UX design, internships, and production client work.',
  },
  {
    id: 'career',
    label: 'Career Experience',
    eyebrow: 'LEADERSHIP & COMMUNITY',
    summary: 'Leadership roles, volunteering, community initiatives, and recognition.',
  },
];


export const ROLES_TIMELINE_DATA = {
  education: [
    {
      id: '01',
      title: 'Bachelor of Technology in Computer Science & Engineering',
      organization: 'Mar Baselios College of Engineering and Technology (Autonomous), Thiruvananthapuram',
      duration: 'Sep 2023 — May 2027',
      description:
        'Pursuing undergraduate studies in Computer Science and Engineering, with a strong focus on software development, artificial intelligence, UI/UX design, and emerging technologies.',
      highlights: [
        'Maintaining a CGPA of 9.31',
        'Developing projects across full-stack engineering, AI-powered applications, and interactive 3D visualization',
        'Exploring the intersection of product design, frontend engineering, and intelligent systems',
      ],
    },
    {
      id: '02',
      title: 'Higher Secondary Education',
      organization: 'The School of the Good Shepherd, Thiruvananthapuram, Kerala',
      duration: 'Apr 2021 — Mar 2023',
      description:
        'Completed higher secondary education with a foundation in analytical thinking, mathematics, and computer science.',
      highlights: [
        'Achieved 89.2% in Higher Secondary examinations',
        'Developed foundational knowledge in programming and computational thinking',
      ],
    },
    {
      id: '03',
      title: 'Secondary School Education',
      organization: 'The School of the Good Shepherd, Thiruvananthapuram, Kerala',
      duration: '2020 — 2021',
      description:
        'Completed secondary education, building a strong academic foundation and developing an early interest in technology and creative problem-solving.',
      highlights: [
        'Achieved 91.2% in Secondary School examinations',
        'Established a foundation in mathematics, science, and analytical reasoning',
        'Developed an early interest in computers, technology, and digital creativity',
      ],
    },
  ],

  professional: [
    {
      id: '01',
      title: 'Vice Chairperson',
      organization: 'CSI Student Branch MBCET',
      duration: '2025 — Present',
      description:
        'Contributing to the strategic leadership and continued growth of the student branch through technical initiatives, community engagement, and organizational development.',
      highlights: [
        'Coordinate workshops, hackathons, seminars, and industry interactions',
        'Mentor volunteers and facilitate collaboration between faculty, industry experts, and student members',
        'Previously served as Chairperson (2024–2025) and Secretary (2023–2024)',
      ],
    },
    {
      id: '02',
      title: 'Creative & Technical Head',
      organization: 'IET On Campus MBCET',
      duration: '2025 — Present',
      description:
        'Leading creative and technical initiatives, shaping the visual communication, digital presence, and technical resources of the campus chapter.',
      highlights: [
        'Lead branding, UI design, and promotional campaigns for chapter activities',
        'Support the planning and execution of workshops, seminars, and flagship events',
        'Mentor student volunteers and drive creative and technical initiatives',
      ],
    },
    {
      id: '03',
      title: 'Secretary',
      organization: 'IEEE Computer Society Student Branch Chapter MBCET',
      duration: '2025 — 2026',
      description:
        'Managed chapter operations and supported technical community development through workshops, seminars, hackathons, and outreach initiatives.',
      highlights: [
        'Coordinated technical programs and professional development activities',
        'Managed documentation, communications, and operational activities',
        'Collaborated with faculty, IEEE volunteers, and industry professionals',
      ],
    },
    {
      id: '04',
      title: 'Design Specialist',
      organization: 'Association for Computer Engineers (ACE), MBCET',
      duration: '2025 — Present',
      description:
        'Contributing to the visual identity and design initiatives of the computer engineering association through digital communication and product design.',
      highlights: [
        'Design event branding, social media creatives, presentations, and promotional assets',
        'Prepare UI designs, UX reports, wireframes, and design documentation',
        'Maintain consistent visual identity across departmental initiatives',
      ],
    },
    {
      id: '05',
      title: 'Skill Development Co-Lead',
      organization: 'Catalyst — Mar Baselios IEDC',
      duration: '2024 — 2025',
      description:
        'Supported skill development and innovation initiatives by coordinating structured learning experiences and connecting students with emerging technologies.',
      highlights: [
        'Organized workshops, bootcamps, and hands-on training sessions',
        'Coordinated with mentors, industry experts, and volunteers',
        'Promoted innovation, entrepreneurship, and continuous learning',
      ],
    },
    {
      id: '06',
      title: 'Creative & Technical Volunteer',
      organization: 'MuLearn Foundation',
      duration: '2024',
      description:
        'Contributed to community-driven creative initiatives and large-scale skill development events through visual design and collaborative execution.',
      highlights: [
        'Supported branding and creative direction for Launchpad’24',
        'Designed digital and print communication materials',
        'Collaborated with teams to deliver engaging event experiences',
      ],
    },
  ],

  career: [
    {
      id: '01',
      title: 'UI/UX Design Intern',
      organization: 'MuLearn Foundation',
      duration: 'Oct 2025 — Dec 2025',
      description:
        'Contributed to designing intuitive, user-centered digital experiences through research, interface design, prototyping, and usability improvements.',
      highlights: [
        'Designed user interfaces, wireframes, and interactive prototypes for digital products',
        'Conducted user research and usability testing to improve accessibility and user experience',
        'Collaborated with cross-functional teams to maintain consistent design systems and visual guidelines',
        'Delivered responsive interface solutions using Figma',
      ],
    },
    {
      id: '02',
      title: 'Software Engineering Intern',
      organization: 'Triassic Solutions Pvt. Ltd.',
      duration: 'Jun 2025',
      description:
        'Contributed to the development of MaxProfit, a financial analytics and profitability management platform, working across frontend development, backend logic, and reporting modules.',
      highlights: [
        'Implemented revenue tracking, cost management, and financial forecasting modules',
        'Worked with JavaScript, Python, and CSS across application development',
        'Assisted in implementing role-based access control (RBAC) and deployment workflows',
      ],
    },
    {
      id: '03',
      title: 'Research Intern',
      organization: 'Indian Institute of Space Science and Technology (IIST)',
      duration: 'Dec 2024 — Jan 2025',
      description:
        'Explored emerging cryptographic technologies through research on lattice-based cryptography and post-quantum cryptographic systems.',
      highlights: [
        'Conducted research under Prof. B. S. Manoj',
        'Reviewed IEEE and ACM research publications on modern cryptographic schemes',
        'Authored a comprehensive survey report on post-quantum security technologies',
      ],
    },
    {
      id: '04',
      title: 'Graphic Design Intern',
      organization: 'MuLearn Foundation',
      duration: 'Feb 2024 — Aug 2024',
      description:
        'Contributed to the creative direction and visual communication of community initiatives through branding, graphic design, and digital campaign assets.',
      highlights: [
        'Designed branding assets, social media creatives, posters, and marketing materials',
        'Led creative direction for Launchpad’24, designing event branding and digital assets',
        'Collaborated with multiple teams to deliver visual experiences across digital and print platforms',
      ],
    },
  ],
};

