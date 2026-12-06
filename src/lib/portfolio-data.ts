export interface Social {
  label: string;
  href: string;
  brand: "github";
}

export const ABOUT = {
  name: "Nhat Nguyen",
  handle: "thepixelme",
  title: "Full-stack engineer and product strategist",
  location: "USA, Earth",
  bio: "I build software and I think about what it costs and what it earns. The work I like best is where the technical decision and the business decision are the same decision: what to build, what to buy, and what it will cost to run once real customers are on it. Requirements usually arrive vague. My job is to turn them into something that holds up when it is under load.",
  skills: [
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
    {
      category: "Business & Product",
      items: [
        "Product Strategy & Roadmapping",
        "Agile Leadership",
        "User-Centric Design",
      ],
    },
  ],
};

export const SOCIALS: Social[] = [
  { label: "GitHub", href: "https://github.com/thepixelme", brand: "github" },
];
