import { airportTags, zomatoTags, vedapathTags } from './projectTags';
import { rentomojoProject } from './rentomojo';
// Homepage data for the V1 portfolio landing page.
//
// Contact links (email, LinkedIn, resume) and writing links are intentionally
// left undefined until real values exist — the page renders honest fallbacks
// rather than dead links. Missing links are tracked in PROFILE_TODOS.md.

export interface FeaturedProject {
  title: string;
  description?: string;
  tags?: string[];
  /** Internal route handled by react-router. */
  href?: string;
  thumbnail: {
    src?: string;
    alt: string;
    video?: string;
    mobileLoop?: string;
    mobileOpening?: string;
    fit?: 'cover' | 'contain';
  };
  /** One line on what this project proves to a hiring manager. */
  proof?: string;
  ribbon?: string;
  invertContentOnHover?: boolean;
}

export interface Capability {
  title: string;
  text: string;
}

export interface HomeContact {
  heading: string;
  body: string;
  /** Left undefined until a real address exists; never fabricated. */
  email?: string;
  linkedin?: string;
}

export interface HomePageData {
  name: string;
  role: string;
  /** Public path to the resume PDF; only set when the file exists in public/. */
  resumeUrl?: string;
  hero: {
    heading: string;
    main: string;
    supporting: string;
  };
  featuredProjects: FeaturedProject[];
  capabilities: Capability[];
  toolsLabel: string;
  tools: string[];
  contact: HomeContact;
  /** Only rendered if real links exist; empty means the section is skipped. */
  writingLinks?: { label: string; href: string }[];
}

export const homePageData: HomePageData = {
  name: 'Hardik Monga',
  role: 'Product / Interaction Designer',
  resumeUrl: '/CV/Hardik-Monga-Resume.pdf',
  hero: {
    heading: 'Product / Interaction Designer',
    main: 'I design product interfaces and phygital interaction systems, from delivery workflows to airport mobility touchpoints.',
    supporting:
      'I turn messy real-world situations into clear flows, screens, and service touchpoints that help people decide what to do next.',
  },
  featuredProjects: [
    {
      title: 'Passenger interaction layers for autonomous airport mobility',
      description:
        'A phygital interaction design thesis exploring GenUI cards, kiosks, and AMR screens across airport mobility touchpoints.',
      tags: airportTags,
      href: '/projects/airport-amr',
      ribbon: 'Client Collaboration',
      thumbnail: {
        // The cover is the first frame of the loop.
        src: '/projects/airport-amr/thumbnail/words-into-interface.webp',
        video: '/projects/airport-amr/thumbnail/words-into-interface.mp4',
        mobileLoop: '/projects/airport-amr/thumbnail/words-into-interface-mobile.webp',
        alt: 'A text box reading “I’m hungry” above the card it produced: a restaurant three minutes from the gate, with buttons to start walking or see the menu. The same box goes on to answer requests about heavy bags, a gate change, and wheelchair help.',
      },
      proof:
        'Shows how I design across phone, kiosk, vehicle interior, and exterior display surfaces.',
    },    {
      title: 'Helping delivery partners find the right entrance after arrival',
      description:
        'A product design case study focused on last-hundred-meter delivery friction, community landmarks, and rider-facing UI decisions.',
      tags: zomatoTags,
      href: '/projects/zomato-delivery',
      thumbnail: {
        // The cover is the first frame of the loop.
        src: '/projects/zomato/thumbnail/landmarks-card.webp',
        video: '/projects/zomato/thumbnail/landmarks-card.mp4',
        mobileLoop: '/projects/zomato/thumbnail/landmarks-card-mobile.webp',
        alt: 'The Reach Drop screen of the delivery app with a red pin on its map. The loop then lifts out the Community Landmarks card, which scrolls through photos and short tips from other riders, and shows the full landmarks list and the add-a-note screen beside it.',
      },
      proof:
        'Shows how I identify a narrow workflow problem and translate it into a screen-level product response.',
    },
    {
      title: 'Vedapath Redesign: Navigating Hindu Scriptures in a Mobile App',
      description: 'A mobile app redesign focused on a calmer homepage and a smoother path to reading each shloka.',
      tags: vedapathTags,
      href: '/projects/vedapath',
      thumbnail: {
        // The cover is the first frame of the loop.
        src: '/projects/vedapath/thumbnail/the-changes.webp',
        video: '/projects/vedapath/thumbnail/the-changes.mp4',
        mobileLoop: '/projects/vedapath/thumbnail/the-changes-mobile.webp',
        alt: 'Three screens of the original Vedapath app: a crowded home page between two chapter-selection pages. The loop then shows the redesign, with scriptures first on the home page, the meaning on the same page as the verse, and a list for jumping to any chapter.',
      },
      proof: '',
    },
    ...(import.meta.env.DEV ? [rentomojoProject] : []),
    {
      title: 'My other side',
      description:
        'A collection of photography, animation, graphic and brand design, and articles published on Medium.',
      tags: ['Motion Design', 'Photography', 'Blog Writing'],
      href: '/projects/my-other-side',
      invertContentOnHover: true,
      thumbnail: {
        video: '/projects/my-other-side/am2.mp4',
        alt: 'Looping preview for My other side',
        fit: 'contain',
      },
    },

  ],
  capabilities: [
    {
      title: 'Product thinking',
      text: 'Narrowing broad problem areas into specific user moments, flows, and product decisions.',
    },
    {
      title: 'Interaction systems',
      text: 'Designing how people move between screens, touchpoints, physical spaces, and service states.',
    },
    {
      title: 'UI craft',
      text: 'Building clear interface layouts, screen hierarchies, and responsive presentation for web and product surfaces.',
    },
    {
      title: 'Research translation',
      text: 'Turning interviews, field observations, maps, and system diagrams into design direction.',
    },
  ],
  toolsLabel: 'Tools I use across design and prototyping',
  tools: [
    'Figma',
    'FigJam',
    'Illustrator',
    'Photoshop',
    'After Effects',
    'ChatGPT',
    'Miro',
    'Figma Weave',
    'Higgsfield',
    'Gemini Omni',
    'Codex',
  ],
  contact: {
    heading: "Let's talk about product and interaction design roles.",
    body: "I'm currently looking for Product Design, UI-UX, and Interaction Design opportunities where I can work on clear flows, useful interfaces, and systems that connect digital and physical experiences.",
    email: 'hardikmonga311@gmail.com',
    linkedin: 'https://www.linkedin.com/in/hardik-monga/',
  },
  // writingLinks intentionally omitted — no real links yet.
};
