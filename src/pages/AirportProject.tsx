import { AppShell } from '../components/AppShell';
import { Container } from '../components/Layout';
import { AirportProjectHero } from '../components/AirportProjectHero';
import { AirportProjectOverview } from '../components/AirportProjectOverview';
import { AirportGenUIExperience } from '../components/AirportGenUIExperience';
import { PassengerDeviationMap } from '../components/PassengerDeviationMap';
import { AirportPersonalisedScreens } from '../components/AirportPersonalisedScreens';
import { BusinessEvaluationFramework } from '../components/BusinessEvaluationFramework';
import { SystemDependenciesSection } from '../components/SystemDependenciesSection';
import { PhysicalAutonomousProductGallery } from '../components/PhysicalAutonomousProductGallery';
import { ResearchLibrary } from '../components/ResearchLibrary';
import { VisualValidationRoadmap } from '../components/VisualValidationRoadmap';
import { ProjectFooterNav } from '../components/ProjectFooterNav';
import { airportProject } from '../data/airport';

/**
 * AirportProject is the recruiter-first case-study page for the Airport AMR project.
 * Content is sourced from `airportProject` in src/data/airport.ts. Sections are
 * rendered only when their data is present, so the page degrades gracefully.
 * Dense or unresolved historical boards remain in the repository rather than
 * being forced into the production narrative.
 */
export function AirportProject() {
  const project = airportProject;

  return (
    <AppShell>
      <Container>
        <div className="space-y-20 py-10 sm:space-y-28 sm:py-14 lg:space-y-32 lg:py-16">
          <AirportProjectHero project={project} />
          <AirportProjectOverview project={project} />

          <AirportGenUIExperience />

          <PassengerDeviationMap />

          <AirportPersonalisedScreens />

          <BusinessEvaluationFramework />

          <SystemDependenciesSection />

          <PhysicalAutonomousProductGallery />

          <ResearchLibrary />

          <VisualValidationRoadmap />

          <ProjectFooterNav
            email="hardikmonga311@gmail.com"
            otherProjectHref="/projects/zomato-delivery"
            otherProjectTitle="Helping delivery partners find the right entrance after arrival"
            otherProjectDescription="Last-hundred-meter delivery friction, community landmarks, and rider-facing UI decisions."
          />
        </div>
      </Container>
    </AppShell>
  );
}
