import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { homePageData } from '../../src/data/home';
import { experience } from './workIndexData';

const rentomojo = '/projects/rentomojo';
const srishti = 'https://srishtimanipalinstitute.in/';
const elocienVideo = 'https://youtu.be/tbQ7u1eHnp0?si=HArH3a2Xz8lIHhyJ';

function Destination({ href, ...props }: ComponentPropsWithoutRef<'a'> & { href: string }) {
  return href.startsWith('/')
    ? <Link to={href} {...props} />
    : <a href={href} target="_blank" rel="noreferrer" {...props} />;
}

const experienceDestinations: Record<string, string> = {
  rentomojo,
  elocien: elocienVideo,
  sutra: 'https://in.linkedin.com/company/sutranetworks',
};
const practiceDestinations: Record<string, { cursor: string; href: string }> = {
  'Product thinking': { cursor: 'product-thinking', href: 'https://www.svpg.com/four-big-risks/' },
  'Interaction systems': { cursor: 'interaction-systems', href: 'https://www.nngroup.com/articles/service-blueprints-definition/' },
  'UI craft': { cursor: 'ui-craft', href: 'https://www.nngroup.com/articles/principles-visual-design/' },
  'Research translation': { cursor: 'research-translation', href: 'https://www.gov.uk/service-manual/user-research/analyse-a-research-session' },
};

export function AboutProfileDetails() {
  return (
    <>
      <section aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <dl>
          {experience.map(({ company, role, dates, work, brand }) => (
            <div className="lab-about-preview-row" data-brand={brand} key={brand}>
              <dt><Destination href={experienceDestinations[brand]}>{company}</Destination></dt>
              <dd>
                <p>{role} · {dates}</p>
                <ul className="lab-experience-work">{work.map(task => <li key={task}>{task}</li>)}</ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <dl>
          <div className="lab-about-preview-row" data-brand="srishti">
            <dt><Destination href={srishti}>Srishti Manipal Institute of Art, Design &amp; Technology</Destination></dt>
            <dd>B.Des in Human Centered Design (Product Design) · 2022–2026</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="practice-heading">
        <h2 id="practice-heading">How I work</h2>
        <dl>{homePageData.capabilities.map(({ title, text }) => {
          const { cursor, href } = practiceDestinations[title];
          return <div className="lab-about-preview-row lab-practice-row" key={title}
            style={{
              '--about-cursor': `url("/profile-previews/${cursor}-white-cursor.png") 5 5, pointer`,
              '--about-cursor-hd': `image-set(url("/profile-previews/${cursor}-white-cursor.png") 1x, url("/profile-previews/${cursor}-white-cursor@2x.png") 2x) 5 5, pointer`,
            } as CSSProperties}>
            <dt><Destination href={href}>{title}</Destination></dt><dd>{text}</dd>
          </div>;
        })}</dl>
      </section>
    </>
  );
}
