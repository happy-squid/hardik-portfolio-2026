import aboutPortrait from './media/about-portrait.jpg';
import { ToolStrip } from '../../src/components/ToolStrip';
import { homePageData } from '../../src/data/home';
import { AboutProfileDetails } from './ProfilePreviews';
import { NameScriptHeading, type NameScriptControl } from './NameScriptHeading';
import { intro } from './portfolioContent';

const { name, role, tools, resumeUrl, contact } = homePageData;

export function AboutPage(nameScript: NameScriptControl) {
  return (
    <main id="main-content" className="lab-container lab-about">
      <header className="lab-intro lab-about-intro">
        <div>
          <NameScriptHeading name={name} {...nameScript} />
          <p className="lab-role">{role}</p>
          <p>{intro}</p>
          <div className="lab-about-links">
            {resumeUrl && <a href={resumeUrl}>Résumé ↗</a>}
            {contact.linkedin && <a href={contact.linkedin}>LinkedIn ↗</a>}
          </div>
        </div>
        <img className="lab-portrait" src={aboutPortrait} width="540" height="360" alt={`Portrait of ${name}`} />
      </header>
      <AboutProfileDetails />
      <section aria-labelledby="tools-heading">
        <h2 id="tools-heading">Tools</h2>
        <ToolStrip tools={tools} />
      </section>
    </main>
  );
}
