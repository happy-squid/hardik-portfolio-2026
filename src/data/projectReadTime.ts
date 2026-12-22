// Rendered case copy at 200 words per minute, rounded. Rentomojo includes its 13 slides.
export const projectReadMinutes = {
  '/projects/rentomojo': 4,
  '/projects/airport-amr': 11,
  '/projects/vedapath': 3,
  '/projects/zomato-delivery': 7,
};

export function projectReadTime(href: string): number | undefined {
  return (projectReadMinutes as Record<string, number | undefined>)[href];
}
