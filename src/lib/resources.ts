export type ResourceArticle = {
  slug: string;
  title: string;
  description: string;
  image: string;
  published: boolean;
  relatedHref?: string;
  relatedLabel?: string;
};

export const resources: ResourceArticle[] = [
  {
    slug: "adhd-assessments-explained",
    title: "ADHD assessments explained: what to expect and who they help",
    description:
      "A plain-English guide to ADHD assessments, including the signs, what the process involves and how a diagnosis can help.",
    image: "/images/concern-adhd.jpg",
    published: true,
    relatedHref: "/assessments/adhd-assessment/",
    relatedLabel: "ADHD assessment",
  },
];

export const publishedResources = () =>
  resources.filter((r) => r.published);
