import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import SEO from '../Components/SEO';
import ProjectGrid from '../Components/projectGrid';
import PageLayout from '../Components/PageLayout';
import RouteFallback from '../Components/RouteFallback';
import { lazyPage } from '../routes/lazyPages';
import { PROJECT_ROUTES } from '../content/routes';
import { SITE } from '../content/site';

// One lazy component per case study. The registry resolves these through the
// same preload path used by the prerenderer and hydration.
const PROJECT_COMPONENTS = Object.fromEntries(
  PROJECT_ROUTES.map((route) => [route.id, lazyPage(route.id)])
);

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
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route
            index
            element={
              <>
                <SEO
                  title={TITLE}
                  description={DESCRIPTION}
                  ogUrl={`${SITE.origin}/projects`}
                  schema={[projectsSchema]}
                />
                <ProjectGrid />
              </>
            }
          />
          {PROJECT_ROUTES.map((route) => {
            const Project = PROJECT_COMPONENTS[route.id];
            return <Route key={route.id} path={route.slug} element={<Project />} />;
          })}
        </Routes>
      </Suspense>
    </PageLayout>
  );
};

export default Projects;
