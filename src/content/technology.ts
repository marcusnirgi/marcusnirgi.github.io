export type TechnologyGroup = {
  label: string;
  items: string[];
};

export const technologyGroups: TechnologyGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "Python", "C#", "C++", "C", "Lua"],
  },
  {
    label: "Web",
    items: ["React", "Vite", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    label: "Systems",
    items: ["Linux 𖹭", "Docker", "NATS.io", "RabbitMQ"],
  },
  {
    label: "Tools",
    items: ["Git", "Figma", "Jest", "Playwright", "ImHex"],
  },
];
