// Portfolio constants - All portfolio data in one place

export interface Author {
  _id: string;
  name: string;
  initials: string;
  avatar?: {
    asset?: {
      url?: string;
    };
  };
  description?: any[];
  summary?: any[];
  location?: string;
  skills?: string[];
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
    email?: string;
  };
}

export interface WorkExperience {
  _id: string;
  company: string;
  title: string;
  logo?: {
    asset?: {
      url?: string;
    };
  };
  location?: string;
  startDate: string;
  endDate?: string;
  description?: any[];
  url?: string;
}

export interface Education {
  _id: string;
  school: string;
  degree: string;
  logo?: {
    asset?: {
      url?: string;
    };
  };
  startDate: string;
  endDate: string;
  url?: string;
}

export interface Project {
  _id: string;
  title: string;
  description: any[];
  startDate?: string;
  endDate?: string;
  technologies?: string[];
  image?: {
    asset?: {
      url?: string;
    };
  };
  video?: string;
  links?: {
    title: string | null;
    url: string | null;
    type: string | null;
  }[];
}

// Portfolio data
export const AUTHOR: Author = {
  _id: "author-1",
  name: "Zyatech Private Limited",
  initials: "Z",
  avatar: {
    asset: {
      url: "/ficon.png",
    },
  },
  description: [
    {
      _type: "block",
      children: [
        {
          _type: "span",
          text: "Helping businesses go digital with technology built to scale.",
        },
      ],
    },
  ],
  summary: [
    {
      _type: "block",
      children: [
        {
          _type: "span",
          text: "Zyatech Private Limited was founded by Firoz Khan, a software developer who started this company to put practical technology into real businesses. Our story began with a food delivery app in a tier 2 city and grew into building digital products and tech solutions for brands that want to grow online. From apps and websites to the systems behind the scenes, we help teams launch faster and run smoother. Everything we do is focused on turning business goals into software that works in the real world.",
        },
      ],
    },
  ],
  location: "India",
  // All skills from portfolio-8: Frontend (5) + Backend (3) + Tools (4) = 12 skills
  skills: [
    "Vue.js",
    "React",
    "Angular",
    "JavaScript",
    "TypeScript",
    "Next.js",
    "AWS",
    "Git",
    "GitHub",
    "APIs",
    "HTML5",
    "CSS3",
    "VS Code",
    "SQL",
    "PostgreSQL",
  ],
  social: {
    github: "https://github.com/firoz8948",
    linkedin: "https://linkedin.com/in/firozkhan8948/",
    email: "firoz8948@gmail.com",
  },
};

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    _id: "work-1",
    company: "Sandhya Technology Solutions",
    title: "Software Developer",
    location: "India",
    startDate: "August 2025",
    endDate: "Present",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Spearheading the development of cutting-edge web applications using React, Next.js, Angular, and Vue.js. Architecting scalable solutions that deliver exceptional user experiences while maintaining peak performance.",
          },
        ],
      },
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Building end-to-end features from intuitive frontends to robust backend APIs. Collaborating with cross-functional teams to transform business requirements into elegant, production-ready code. Implementing best practices for code quality, testing, and deployment workflows.",
          },
        ],
      },
    ],
  },
];

export const EDUCATION: Education[] = [
  // Add your education details here if needed
];

// Only 4 projects with images from portfolio-8
export const PROJECTS: Project[] = [
  {
    _id: "project-1",
    title: "A Premium Leather Website",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "JBS & Co. was well known in Lansdowne, UK for quality leather and steady walk-in sales, but had little presence online. We built a polished e-commerce site that showcases their products, tells their story, and makes checkout straightforward—helping the brand reach buyers beyond the high street and earn confidence from first-time online customers.",
          },
        ],
      },
    ],
    technologies: ["Brand Go Online", "Built trust", "Online sales"],
    image: {
      asset: {
        url: "/projects/lansdowne.png",
      },
    },
    links: [
      {
        title: "Live Demo",
        url: "https://lansdowneleather.com/",
        type: "demo",
      },
    ],
  },
  {
    _id: "project-2",
    title: "A Live Darshan App/website - Jambhvani",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Devotees were juggling social posts, separate calls, and scattered resources just to join live darshan and bhajan sessions. We delivered a dedicated Jambhvani platform where hosts can start meetings, invite participants, and stream spiritual gatherings in one place—alongside e-books, video books, and a community feed that keeps the sangat connected between events.",
          },
        ],
      },
    ],
    technologies: [
      "Live Meet",
      "E-books",
      "Video books",
      "Community feed",
      "Live darshan",
    ],
    image: {
      asset: {
        url: "/projects/jambhvanii.png",
      },
    },
    links: [
      {
        title: "Live Demo",
        url: "https://jambhvani.com/",
        type: "demo",
      },
    ],
  },
  {
    _id: "project-3",
    title: "Tirupati Balaji — UPVC & Railing Website",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Tirupati Balaji serves Fatehpur Shekhawati and nearby areas with UPVC windows and stainless-steel railing, but most enquiries still came from referrals and walk-ins. We built UPVC Dekho—a clear, mobile-friendly site that showcases window styles, SSR work, project photos, and an easy path to call or request a quote, helping the team reach homeowners and builders across Shekhawati online.",
          },
        ],
      },
    ],
    technologies: [
      "UPVC windows",
      "SSR railing",
      "German-grade profiles",
      "Heat & sound insulation",
      "Precision installation",
    ],
    image: {
      asset: {
        url: "/projects/upvcdekho.jpg",
      },
    },
    links: [
      {
        title: "Live Demo",
        url: "https://upvcdekho.com/",
        type: "demo",
      },
    ],
  },
  {
    _id: "project-4",
    title: "ChairDekho — Chairs & Wholesale Website",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "ChairDekho runs one of the largest chair wholesale showrooms in Vasai–Virar, serving homes, shops, societies, and events with plastic, dining, office, and garden seating. We launched chairdekho.in so customers can browse by chair type, see trending picks, and call or order for single pieces or bulk—without visiting Nalasopara West in person every time.",
          },
        ],
      },
    ],
    technologies: [
      "Shop by type",
      "Bulk orders",
      "Wholesale pricing",
      "Vasai–Virar delivery",
      "Trusted brands",
    ],
    image: {
      asset: {
        url: "/projects/chairdekho.jpg",
      },
    },
    links: [
      {
        title: "Live Demo",
        url: "https://chairdekho.in/",
        type: "demo",
      },
    ],
  },
];

