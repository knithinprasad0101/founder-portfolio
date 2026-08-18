export interface Venture {
  title: string;
  role: string;
  status: "Active" | "In Development" | "Launching" | "Coming Soon";
  description: string;
  image: string;
  url: string;
}

export interface ValueCard {
  title: string;
  description: string;
  icon: string;
}

export interface JourneyMilestone {
  title: string;
  subtitle: string;
  description: string;
  year: string;
}

export interface PhilosophyItem {
  title: string;
  description: string;
  icon: string;
}

export interface NandanaData {
  name: string;
  role: string;
  companyName: string;
  tagline: string;
  email: string;
  intro: string;
  aboutText: string;
  ventures: Venture[];
  leadership: ValueCard[];
  journey: JourneyMilestone[];
  philosophy: PhilosophyItem[];
  gallery: string[];
}

export const nandanaData: NandanaData = {
  name: "B NANDANA",
  role: "Co-Founder & CEO",
  companyName: "FW Concepts",
  tagline: "Leadership. Trust. Growth. Professional Excellence.",
  email: "B.nandana417@gmail.com",
  intro: "Leading the future of education and traditional brands with high-integrity leadership and vision.",
  aboutText: "Dedicated to helping students discover educational opportunities through innovation, trust, and personalized guidance. As Co-Founder & CEO of FW Concepts, she guides multiple high-growth business divisions, steering the company toward a legacy of excellence and trust.",
  ventures: [
    {
      title: "Education Consultancy",
      role: "CEO & Business Head",
      status: "In Development",
      description: "Leading the development of a modern education consultancy platform focused on admissions guidance, student counseling, career planning, and connecting students with the right educational opportunities.",
      image: "/images/consultancy.jpg",
      url: "https://consultancy.fwconcepts.in"
    },
    {
      title: "JS Pride Goli Soda",
      role: "Co-Founder & Executive Leadership",
      status: "Active",
      description: "Supporting the growth and strategic development of JS Pride Goli Soda, building a modern beverage brand while preserving the authenticity of traditional Indian Goli Soda.",
      image: "/images/soda-bottle.png",
      url: "https://goli.fwconcepts.in"
    },
    {
      title: "FW Resorts",
      role: "Co-Founder & Executive Leadership",
      status: "Coming Soon",
      description: "Planning a premium hospitality and resort experience focused on luxury, comfort, nature, and exceptional customer experiences.",
      image: "/images/resort.jpg",
      url: "https://resorts.fwconcepts.in"
    }
  ],
  leadership: [
    {
      title: "Innovation",
      description: "Pioneering state-of-the-art platforms to simplify guidance, counseling, and accessibility in the education sector.",
      icon: "Lightbulb"
    },
    {
      title: "Vision",
      description: "Steering diverse divisions of FW Concepts with a cohesive strategy built on sustainable, long-term impact.",
      icon: "Eye"
    },
    {
      title: "Empowerment",
      description: "Enabling students and professionals to unlock their true potential through resources, mentorship, and opportunity.",
      icon: "Award"
    },
    {
      title: "Education",
      description: "Believing that knowledge is the primary catalyst for positive societal change and career development.",
      icon: "BookOpen"
    },
    {
      title: "Integrity",
      description: "Adhering to strict, transparent, and ethical standards across all client relationships and corporate operations.",
      icon: "ShieldCheck"
    },
    {
      title: "Strategic Growth",
      description: "Scaling brand presence and operations across multiple sectors while maintaining premium standards of quality.",
      icon: "TrendingUp"
    }
  ],
  journey: [
    {
      title: "The Beginning",
      subtitle: "Academic Foundations & Vision",
      description: "Cultivated a deep interest in educational structures, realizing the critical gap in personalized and simplified student counseling.",
      year: "Phase 1"
    },
    {
      title: "Executive Leadership",
      subtitle: "Stepping into Corporate Management",
      description: "Assumed pivotal leadership roles, developing cross-industry expertise in project coordination, brand building, and corporate governance.",
      year: "Phase 2"
    },
    {
      title: "Building FW Concepts",
      subtitle: "Co-Founding a Luxury Corporate Entity",
      description: "Partnered to establish FW Concepts as a premier business group managing traditional soda brands, hospitality, and education.",
      year: "Phase 3"
    },
    {
      title: "Education Consultancy Launch",
      subtitle: "CEO & Business Head",
      description: "Spearheaded the creation of the education division, building a modern platform to connect students with global educational opportunities.",
      year: "Phase 4"
    },
    {
      title: "Future Expansion",
      subtitle: "Pioneering New Horizons",
      description: "Guiding the strategic development of luxury resorts and expanding FW Concepts' global footprint in consultancy and services.",
      year: "Phase 5"
    }
  ],
  philosophy: [
    {
      title: "Lead with Purpose",
      description: "Leadership is about establishing clarity of intent and driving positive change that impacts lives beyond corporate bottom lines.",
      icon: "Compass"
    },
    {
      title: "People First",
      description: "Every successful venture is built on strong relationships. Caring for our team, clients, and students is our highest priority.",
      icon: "Users"
    },
    {
      title: "Education Changes Lives",
      description: "Access to quality counseling and academic planning can completely redefine a student's career trajectory.",
      icon: "Sparkles"
    },
    {
      title: "Continuous Growth",
      description: "Stagnation is the enemy of progress. We must continuously refine our platforms, services, and self-knowledge.",
      icon: "ArrowUpRight"
    },
    {
      title: "Integrity Above Everything",
      description: "Trust takes years to build and seconds to break. Honest communication is the foundation of all of our business divisions.",
      icon: "Shield"
    },
    {
      title: "Building Long-Term Value",
      description: "We avoid short-term trends. Every strategy we deploy is built to foster lasting trust and generational value.",
      icon: "Layers"
    }
  ],
  gallery: [
    "/images/consultancy.jpg",
    "/images/soda-bottle.png",
    "/images/resort.png"
  ]
};
