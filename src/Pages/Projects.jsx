import SEO from '../Components/SEO';
import ProjectGrid from '../Components/projectGrid';
import PageLayout from '../Components/PageLayout';
import { SITE } from '../content/site';

const TITLE = 'Projects | Samrat Parajuli — Android, Flutter & Web Builds';
const DESCRIPTION =
  'Android, Flutter, backend, and web builds by Samrat Parajuli — shipped Kotlin and Jetpack Compose apps like Avalokan, Tasks, and The Movie App, alongside client work and earlier C and web foundations.';

const Projects = () => {
  const projectsSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE.origin}/projects#webpage`,
    url: `${SITE.origin}/projects`,
    name: TITLE,
    description: DESCRIPTION,
    isPartOf: { '@id': `${SITE.origin}/#website` },
    about: { '@id': `${SITE.origin}/#person` },
  };

  return (
    <PageLayout>
      <SEO
        title={TITLE}
        description={DESCRIPTION}
        ogUrl={`${SITE.origin}/projects`}
        schema={[projectsSchema]}
      />
      <ProjectGrid />
    </PageLayout>
  );
};

export default Projects;
