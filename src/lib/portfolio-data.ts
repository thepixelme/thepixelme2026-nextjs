export interface Social {
  label: string;
  href: string;
  brand: "github";
}

export const ABOUT = {
  name: "Nhat Nguyen",
  handle: "thepixelme",
  title: "The Bridge Between Technology and Business",
  location: "USA, Earth",
  bio: "I'm the bridge between technology and business. I lead technology teams that build and launch products to solve business problems. I'm Director of Product at Bonneville International, a media company, and I co-founded LamGig, a platform that gives small businesses their own website, apps, online ordering, booking, and marketing. I've been a software engineer for more than a decade, and I designed and built LamGig myself. The work I like best is where the technical decision and the business decision are the same decision: what to build, what to buy, and what it will cost to run once real customers are on it.",
  skills: [
    {
      category: "Product & Leadership",
      items: [
        "Product Strategy & Roadmapping",
        "Agile Leadership",
        "User-Centric Design",
      ],
    },
    {
      category: "Core Tech",
      items: [
        "JavaScript",
        "TypeScript",
        "React",
        "React Native",
        "Node.js",
        "PostgreSQL",
      ],
    },
    {
      category: "Cloud & Scaling",
      items: ["AWS/DevOps", "CI/CD Pipeline", "System Architecture"],
    },
  ],
};

export const SOCIALS: Social[] = [
  { label: "GitHub", href: "https://github.com/thepixelme", brand: "github" },
];
