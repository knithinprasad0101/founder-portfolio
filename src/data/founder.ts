export interface Venture {
  title: string;
  description: string;
  status: "Active" | "In Development" | "Coming Soon";
  logo?: string;
  link?: string;
}

export interface VisionValue {
  title: string;
  description: string;
  icon: string;
}

export interface PhilosophyItem {
  title: string;
  description: string;
  icon: string;
}

export interface JourneyMilestone {
  title: string;
  subtitle?: string;
  description?: string;
  icon?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  enabled: boolean;
}

export interface FounderData {
  name: string;
  role: string;
  companyName: string;
  tagline: string;
  motto: string;
  email: string;
  intro: string;
  bio: string;
  imageUrl?: string;
  companyOverview: {
    description: string;
    focusAreas: string[];
  };
  coreValuesAndVision: VisionValue[];
  currentlyBuilding: Venture[];
  leadershipPhilosophy: PhilosophyItem[];
  journey: JourneyMilestone[];
  gallery: string[];
  socialLinks: SocialLink[];
}

export const founderData: FounderData = {
  name: "Y ISAAC BABU",
  role: "Founder",
  companyName: "FW Concepts",
  tagline: "Founder, FW Concepts",
  motto: "Building Businesses. Creating Impact.",
  email: "jspridebapatla@gmail.com",
  imageUrl: "/images/portrait.png",
  intro: "Building businesses that create long-term value through innovation, quality, and customer trust. FW Concepts is a growing organization focused on creating impactful brands across multiple industries.",
  bio: "Founder of FW Concepts dedicated to building sustainable businesses across multiple industries through innovation, quality, and customer trust.",
  companyOverview: {
    description: "A multi-venture company focused on building brands across multiple industries through innovation, quality, customer trust, and long-term business growth.",
    focusAreas: [
      "JS Pride Goli Soda",
      "Education Consultancy",
      "Resorts (Coming Soon)"
    ]
  },
  coreValuesAndVision: [
    {
      title: "Innovation",
      description: "Driving growth by introducing modern ideas, techniques, and efficiency into traditional and modern business sectors.",
      icon: "Lightbulb"
    },
    {
      title: "Quality",
      description: "Maintaining strict standards across all ventures to guarantee the highest value and customer satisfaction.",
      icon: "ShieldCheck"
    },
    {
      title: "Trust",
      description: "Cultivating transparent, honest, and long-lasting relationships with our clients, partners, and communities.",
      icon: "Handshake"
    },
    {
      title: "Long-term Growth",
      description: "Focusing on sustainable business expansion that creates compound value over time.",
      icon: "TrendingUp"
    },
    {
      title: "Entrepreneurship",
      description: "Identifying unmet market opportunities and taking bold, calculated steps to build robust corporate divisions.",
      icon: "Briefcase"
    },
    {
      title: "Future Expansion",
      description: "Continuously scouting emerging markets to diversify the brand portfolio under FW Concepts.",
      icon: "Compass"
    }
  ],
  currentlyBuilding: [
    {
      title: "JS Pride Goli Soda",
      status: "Active",
      description: "Traditional Indian Goli Soda brand focused on quality, freshness, and authentic taste.",
      logo: "/images/goli-soda.png",
      link: "https://goli.fwconcepts.in"
    },
    {
      title: "Education Consultancy",
      status: "In Development",
      description: "Helping students with educational guidance and consultancy services.",
      logo: "/images/education.png",
      link: "https://consultancy.fwconcepts.in"
    },
    {
      title: "FW Concepts Resorts",
      status: "Coming Soon",
      description: "Hospitality and resort venture planned under FW Concepts.",
      logo: "/images/resorts.jpg",
      link: "https://resorts.fwconcepts.in"
    }
  ],
  leadershipPhilosophy: [
    {
      title: "Innovation",
      description: "Developing novel methods to improve operational efficiency and consumer experience.",
      icon: "Sparkles"
    },
    {
      title: "Integrity",
      description: "Acting with uncompromising honesty and moral principles in every business transaction.",
      icon: "Lock"
    },
    {
      title: "Customer First",
      description: "Prioritizing the needs and experience of our customers above all else.",
      icon: "Users"
    },
    {
      title: "Quality",
      description: "Ensuring consistent excellence in our products, services, and operations.",
      icon: "Award"
    },
    {
      title: "Continuous Growth",
      description: "Always learning, adapting, and expanding both personally and organizationally.",
      icon: "LineChart"
    },
    {
      title: "Long-Term Thinking",
      description: "Prioritizing enduring value creation over short-sighted quarterly gains.",
      icon: "CalendarRange"
    }
  ],
  journey: [
    {
      title: "Founded FW Concepts",
      subtitle: "Corporate Inception",
      description: "Established the umbrella brand FW Concepts with a vision of launching values-driven businesses."
    },
    {
      title: "Building JS Pride Goli Soda",
      subtitle: "Active & Scaling",
      description: "Launched the traditional beverage line, establishing supply chains and standardizing regional quality."
    },
    {
      title: "Expanding into Education",
      subtitle: "In Development",
      description: "Structuring the educational consultancy division to guide aspiring students in their academic pathways."
    },
    {
      title: "Entering Hospitality",
      subtitle: "Coming Soon",
      description: "Planning and designing FW Concepts Resorts to offer premium hospitality and leisure spaces."
    },
    {
      title: "Future Business Expansion",
      subtitle: "Strategic Vision",
      description: "Expanding into new sectors and continuing to build long-term value across diverse industries."
    }
  ],
  gallery: [], // Empty initially to test auto-hiding logic. Can be populated with image paths later.
  socialLinks: [
    {
      platform: "LinkedIn",
      url: "https://linkedin.com",
      icon: "Linkedin",
      enabled: false // Disabled/hidden until actual links are provided.
    },
    {
      platform: "Twitter",
      url: "https://twitter.com",
      icon: "Twitter",
      enabled: false
    },
    {
      platform: "Instagram",
      url: "https://instagram.com",
      icon: "Instagram",
      enabled: false
    }
  ]
};
