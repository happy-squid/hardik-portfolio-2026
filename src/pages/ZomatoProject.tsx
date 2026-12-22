import { useSearchParams } from 'react-router-dom';
import { ZomatoQuickRead } from '../components/ZomatoQuickRead';
import { zomatoTags } from '../data/projectTags';
import { AppShell } from '../components/AppShell';
import { Container } from '../components/Layout';
import { ProjectHero } from '../components/ProjectHero';
import { ProjectMetadata } from '../components/ProjectMetadata';
import { ValueAddedBlock } from '../components/ValueAddedBlock';
import { ProjectViewToggle } from '../components/ProjectViewToggle';
import { ProjectIntro } from '../components/ProjectIntro';
import { ProjectJourney } from '../components/ProjectJourney';
import { ProjectEvidence } from '../components/ProjectEvidence';
import { SolutionPreview } from '../components/SolutionPreview';
import { HowItWorks } from '../components/HowItWorks';
import { AlternativesGrid } from '../components/AlternativesGrid';
import { ProjectFooterNav } from '../components/ProjectFooterNav';
import { ZomatoResearchContext, ZomatoSystemExploration, ZomatoSourceMedia, ZomatoTakeaways } from '../components/ZomatoSupplement';
import { ZomatoInterfaceCarousel } from '../components/ZomatoInterfaceCarousel';
import { zomatoProject } from '../data/zomato';

/**
 * ZomatoProject is the case-study page for the Zomato Delivery project.
 * Content is sourced from the typed data object in src/data/zomato.ts.
 * The same page template can be reused for other projects by swapping the data.
 */
export function ZomatoProject() {
  const project = zomatoProject;
  const [params] = useSearchParams();
  const quick = params.get('view') === 'quick';

  return (
    <AppShell>
      <Container>
        {/* Major sections share a calm, consistent vertical rhythm */}
        <div className="space-y-12 py-10 sm:space-y-16 sm:py-14 lg:py-16">

          {/* 1. Project heading + hero media */}
          <ProjectHero
            title={project.title}
            tags={zomatoTags}
            promise={project.promise}
            heroAlt={project.heroAlt}
            heroImage={project.heroImage}
          />

          {/* 2. Metadata grid */}
          <ProjectMetadata metadata={{ ...project.metadata, readTime: quick ? '2 min' : project.metadata.readTime }} />

          {/* 3. Value added strip */}
          <ValueAddedBlock
            label={quick ? 'Intended value for Zomato' : project.valueAdded.label}
            statement={project.valueAdded.statement}
          />

          {/* View toggle */}
          <ProjectViewToggle />

          <div id="zomato-case-content">{quick ? <ZomatoQuickRead /> : <div className="space-y-12 sm:space-y-16">
          {/* Intro section + system map (existing scaffolding) */}
          <ProjectIntro
            heading={project.intro.heading}
            body={project.intro.body}
            systemMap={project.systemMap}
          />

          {/* 5. Current journey / delivery gap */}
          {project.currentJourney && (
            <ProjectJourney data={project.currentJourney} />
          )}

          {/* 6. Evidence (survey only, directional) */}
          {project.evidence && <ProjectEvidence data={project.evidence} />}

          <ZomatoResearchContext />
          <ZomatoSystemExploration />

          {/* 7. Solution at a glance */}
          {project.solutionPreview && (
            <SolutionPreview data={project.solutionPreview} />
          )}

          {/* 8. How it works (proposed community-landmark flow) */}
          {project.howItWorks && <HowItWorks data={project.howItWorks} />}

          <ZomatoInterfaceCarousel />

          {/* 9. Alternatives explored (compact cards) */}
          {project.alternatives && project.alternatives.length > 0 && (
            <AlternativesGrid items={project.alternatives} />
          )}

          <ZomatoSourceMedia />
          <ZomatoTakeaways />
          </div>}</div>

          {/* 10. Closing CTA + navigation to home / other case study */}
          <div className="pt-8 sm:pt-12 lg:pt-16"><ProjectFooterNav
            email="hardikmonga311@gmail.com"
            otherProjectHref="/projects/vedapath"
            otherProjectTitle="Vedapath Redesign: Navigating Hindu Scriptures in a Mobile App"
            otherProjectDescription="Mobile navigation, visual hierarchy, and a smoother scripture-reading experience."
          /></div>

        </div>
      </Container>
    </AppShell>
  );
}
