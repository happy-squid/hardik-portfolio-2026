import { homePageData, type FeaturedProject } from '../../src/data/home';
import { rentomojoProject } from '../../src/data/rentomojo';

export const intro = 'I’ve always liked seeing how people figure things out when the instructions run out. That curiosity drew me to human-centered design, and it still shapes what I make today.';
export const playPath = '/projects/my-other-side';
export const featuredProjects = [
  rentomojoProject,
  ...homePageData.featuredProjects.filter(project => project.href !== rentomojoProject.href),
];
export type WorkProject = FeaturedProject & { href: string };
export const workProjects = featuredProjects.filter(
  (project): project is WorkProject => Boolean(project.href && project.href !== playPath),
);
