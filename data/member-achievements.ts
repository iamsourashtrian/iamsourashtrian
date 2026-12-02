export type MemberAchievement = {
  id: string;
  contributorName?: string;
  image?: string;
  achievementName: string;
  description: string;
  contactEmail?: string;
  contactPhone?: string;
  url?: string;
};

export const memberAchievementTemplate: MemberAchievement = {
  id: "unique-id",
  contributorName: "Contributor name",
  image: "/images/contributors/contributor-name.jpg",
  achievementName: "Achievement name",
  description: "A short description of the achievement and its community impact.",
  contactEmail: "",
  contactPhone: "",
  url: "",
};

export const memberAchievements: MemberAchievement[] = [
  {
    id: "mittelware",
    contributorName: "R R Arjun",
    achievementName: "Mittelware",
    description:
      "Mittelware is a desktop network interceptor. Watch the HTTP and HTTPS traffic of any app on your machine, then block, redirect, modify, mock or pause it with simple rules. No code changes, no proxy fiddling.",
    url: "https://www.mittelware.com/",
  },
  {
    id: "clawmetry",
    achievementName: "ClawMetry",
    description:
      "Independent oversight for autonomous systems: see what a robot or AI agent is doing, catch it going off track, and keep a human able to intervene.",
    contactEmail: "vivek@clawmetry.com",
    url: "https://clawmetry.com",
  },
  {
    id: "v-invoice",
    achievementName: "V-Invoice",
    description: "Your Simple Solution for Invoices & Quotations.",
    url: "https://play.google.com/store/apps/details?id=com.vinvoice.app",
  },
];
