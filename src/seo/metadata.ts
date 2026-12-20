import { PROJECTS, PROFILE, type ProjectItem } from '../data/portfolioData';

export const SITE_URL = 'https://maheshsindam.is-a.dev';

export type RouteView =
  | { kind: 'home' }
  | { kind: 'archive' }
  | { kind: 'project'; id: string };

export function parseBrowserRoute(pathname: string, hash: string): RouteView {
  // Backwards-compatible hash routes (#/works, #/work/<id>)
  if (hash === '#/works' || hash === '#/works/') {
    return { kind: 'archive' };
  }
  if (hash.startsWith('#/work/')) {
    const id = decodeURIComponent(hash.slice('#/work/'.length)).replace(/\/+$/, '');
    if (PROJECTS.some((p) => p.id === id)) {
      return { kind: 'project', id };
    }
  }

  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/works') {
    return { kind: 'archive' };
  }
  if (cleanPath.startsWith('/work/')) {
    const id = decodeURIComponent(cleanPath.slice('/work/'.length));
    if (PROJECTS.some((p) => p.id === id)) {
      return { kind: 'project', id };
    }
  }

  return { kind: 'home' };
}

export function routeToPath(route: RouteView): string {
  if (route.kind === 'archive') return '/works/';
  if (route.kind === 'project') return `/work/${encodeURIComponent(route.id)}/`;
  return '/';
}

export interface RouteSeoData {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'profile' | 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}

function getPersonSchema() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: PROFILE.fullName,
    givenName: 'Mahesh',
    familyName: 'Sindam',
    alternateName: 'mahiS2405',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/mahesh-sindam.jpg`,
    jobTitle: 'Embedded Systems & Software Engineer',
    description:
      'Mahesh Sindam is an Embedded Systems & Software Engineer trained at Emertxe Information Technologies in Bengaluru, building STM32 firmware, Embedded C utilities, Linux system tools, and ESP32 IoT devices.',
    email: `mailto:${PROFILE.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Solapur & Bengaluru',
      addressRegion: 'Maharashtra & Karnataka',
      addressCountry: 'IN',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Dr. Babasaheb Ambedkar Technological University (DBATU) — N. K. Orchid College of Engineering and Technology',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Emertxe Information Technologies, Bengaluru',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'S. E. S. Polytechnic (MSBTE)',
      },
    ],
    knowsAbout: [
      'Embedded Systems',
      'Embedded C',
      'C11 Programming',
      'STM32F103C8T6',
      'ARM Cortex-M3',
      'Firmware Development',
      'Linux System Programming',
      'POSIX System Calls',
      'ESP32 IoT',
      'Data Structures in C',
      'Python',
      'PySide6 (Qt 6)',
    ],
    sameAs: [PROFILE.github, PROFILE.linkedin],
  };
}

function getProjectSchema(project: ProjectItem) {
  const canonicalUrl = `${SITE_URL}/work/${project.id}/`;
  const base: Record<string, unknown> = {
    '@type': project.githubUrl ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${canonicalUrl}#project`,
    name: project.title,
    headline: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    url: canonicalUrl,
    author: { '@id': `${SITE_URL}/#person` },
    creator: { '@id': `${SITE_URL}/#person` },
    keywords: project.tags.join(', '),
    genre: project.category,
  };

  if (project.githubUrl) {
    base.codeRepository = project.githubUrl;
    base.programmingLanguage = project.tags.slice(0, 3);
  }
  if (project.liveUrl) {
    base.sameAs = project.liveUrl;
  }
  if (project.images && project.images.length > 0) {
    base.image = `${SITE_URL}${project.images[0]}`;
  }

  return base;
}

export function getRouteSeo(route: RouteView): RouteSeoData {
  const person = getPersonSchema();
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Mahesh Sindam Portfolio',
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#person` },
    author: { '@id': `${SITE_URL}/#person` },
  };

  if (route.kind === 'project') {
    const project = PROJECTS.find((p) => p.id === route.id) ?? PROJECTS[0];
    const canonicalUrl = `${SITE_URL}/work/${project.id}/`;
    const title = `${project.title} — Mahesh Sindam | ${project.category}`;
    const description = `${project.summary} Built by Mahesh Sindam.`;
    const ogImage =
      project.images && project.images.length > 0
        ? `${SITE_URL}${project.images[0]}`
        : `${SITE_URL}/og-image.jpg`;

    return {
      title,
      description,
      canonicalUrl,
      ogType: 'article',
      ogImage,
      ogImageAlt: `${project.title} — ${project.subtitle} by Mahesh Sindam`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          person,
          website,
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${canonicalUrl}#project` },
            author: { '@id': `${SITE_URL}/#person` },
            inLanguage: 'en',
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Mahesh Sindam', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/works/` },
              { '@type': 'ListItem', position: 3, name: project.title, item: canonicalUrl },
            ],
          },
          getProjectSchema(project),
        ],
      },
    };
  }

  if (route.kind === 'archive') {
    const canonicalUrl = `${SITE_URL}/works/`;
    const title = 'Projects Archive — Mahesh Sindam | Embedded Systems & Software Engineer';
    const description =
      'All 12 embedded systems, Linux C11 utilities, STM32 firmware, ESP32 IoT hardware, and software projects built by Mahesh Sindam.';

    return {
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      ogImage: `${SITE_URL}/og-image.jpg`,
      ogImageAlt: 'Projects Archive — Mahesh Sindam Portfolio',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          person,
          website,
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#person` },
            author: { '@id': `${SITE_URL}/#person` },
            inLanguage: 'en',
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: PROJECTS.length,
              itemListElement: PROJECTS.map((project, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: project.title,
                url: `${SITE_URL}/work/${project.id}/`,
              })),
            },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Mahesh Sindam', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Projects', item: canonicalUrl },
            ],
          },
        ],
      },
    };
  }

  const title = 'Mahesh Sindam | Embedded Systems & Software Engineer';
  const description =
    'Official portfolio of Mahesh Sindam — Embedded Systems & Software Engineer trained at Emertxe Bengaluru, building STM32 firmware, Embedded C tools, Linux systems, and ESP32 IoT.';

  return {
    title,
    description,
    canonicalUrl: `${SITE_URL}/`,
    ogType: 'profile',
    ogImage: `${SITE_URL}/og-image.jpg`,
    ogImageAlt: 'Mahesh Sindam — Embedded Systems & Software Engineer Portfolio',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        website,
        {
          '@type': 'ProfilePage',
          '@id': `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: title,
          description,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          mainEntity: { '@id': `${SITE_URL}/#person` },
          about: { '@id': `${SITE_URL}/#person` },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/og-image.jpg`,
          },
          inLanguage: 'en',
        },
      ],
    },
  };
}
