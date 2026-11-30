import type { SocialLink } from "@/config/types";

export const socialSectionConfig = {
  title: "Socials",
};

export const socialsConfig: SocialLink[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@sehgalaayu",
    href: "https://github.com/sehgalaayu",
    icon: "github",
    action: "external",
    order: 1,
    enabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "in/sehgalaayu",
    href: "https://www.linkedin.com/in/sehgalaayu/",
    icon: "linkedin",
    action: "external",
    order: 2,
    enabled: true,
  },
  {
    id: "x",
    platform: "X (Twitter)",
    handle: "@sehgalaayuu",
    href: "https://x.com/sehgalaayuu",
    icon: "x",
    action: "external",
    tooltipDefault: "Message on X",
    order: 3,
    enabled: true,
  },
  {
    id: "email",
    platform: "Email",
    handle: "sehgalaayu@gmail.com",
    href: "mailto:sehgalaayu@gmail.com",
    icon: "gmail",
    action: "mailto",
    tooltipDefault: "Send email",
    order: 4,
    enabled: true,
  },
  {
    id: "medium",
    platform: "Medium",
    handle: "Deploying a full-stack app to AWS",
    href: "https://medium.com/aws-in-plain-english/how-to-deploy-a-full-stack-app-to-aws-beginner-friendly-devops-guide-f3c3465949c5",
    icon: "medium",
    action: "external",
    order: 5,
    enabled: true,
  },
];
