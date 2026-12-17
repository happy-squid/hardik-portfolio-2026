import { Container } from '../components/Layout';
import { HomeHero } from '../components/HomeHero';
import { FeaturedProjectCard } from '../components/FeaturedProjectCard';
import { CapabilityGrid } from '../components/CapabilityGrid';
import { ToolStrip } from '../components/ToolStrip';
import { ContactSection } from '../components/ContactSection';
import { ScrollAwareHeader } from '../components/ScrollAwareHeader';
import { homePageData } from '../data/home';

/**
 * HomePage is the V1 portfolio landing page. It uses its own semantic header
 * with in-page nav (the shared AppShell header has no nav and is used by the
 * project pages, so it is left untouched here). Layout primitives Container and
 * Reading are reused for visual consistency with the case studies.
 */
export function HomePage() {
  const data = homePageData;

  return (
    <div className="min-h-screen bg-white text-[#111]">
      <ScrollAwareHeader className="border-b border-neutral-200 bg-white/95 py-4 backdrop-blur-sm">
        <Container>
          <nav aria-label="Primary" className="flex items-center justify-between gap-4">
            <a
              href="/"
              aria-label="Refresh homepage"
              className="inline-flex min-h-11 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
            >
              <img src="/logo.png" alt="Hardik Monga" decoding="async" className="h-5 w-auto" />
            </a>
            <ul className="flex items-center gap-5 text-sm text-neutral-600">
              <li>
                <a
                  href="#work"
                  className="hover:text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
                >
                  Contact
                </a>
              </li>
              {data.resumeUrl && <li><a href={data.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm hover:text-neutral-900 focus-visible:outline focus-visible:outline-2">Resume</a></li>}
            </ul>
          </nav>
        </Container>
      </ScrollAwareHeader>

      <main id="top">
        <Container>
          <div className="space-y-16 py-10 sm:space-y-20 sm:py-14 lg:py-16">
            {/* Hero */}
            <HomeHero name={data.name} hero={data.hero} resumeUrl={data.resumeUrl} />

            {/* Featured work */}
            <section id="work" aria-labelledby="work-heading" className="space-y-6">
              <h2
                id="work-heading"
                className="text-xl font-semibold text-[#111] sm:text-2xl"
              >
                Featured work
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {data.featuredProjects.map((project) => (
                  <FeaturedProjectCard key={project.href ?? project.title} project={project} />
                ))}
              </div>
            </section>

            {/* What I bring */}
            <section aria-labelledby="bring-heading" className="space-y-6">
              <h2
                id="bring-heading"
                className="text-xl font-semibold text-[#111] sm:text-2xl"
              >
                What I bring
              </h2>
              <CapabilityGrid capabilities={data.capabilities} />
            </section>

            {/* Tool stack */}
            <section aria-label="Tools" className="space-y-6">
              <ToolStrip label={data.toolsLabel} tools={data.tools} />
            </section>

            {/* Contact */}
            <ContactSection contact={data.contact} resumeUrl={data.resumeUrl} />
          </div>
        </Container>
      </main>
    </div>
  );
}
