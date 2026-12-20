import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ClosingAndFooter } from './components/ClosingAndFooter';
import { CustomCursor } from './components/CustomCursor';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectDetailView } from './components/ProjectDetailView';
import { ProjectsArchiveView } from './components/ProjectsArchiveView';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { getRouteSeo, parseBrowserRoute, routeToPath, type RouteView } from './seo/metadata';
import { initLenis, smoothScrollTo } from './utils/lenisScroll';

export function App({ initialRoute }: { initialRoute?: RouteView } = {}) {
  const [route, setRoute] = useState<RouteView>(() => {
    if (initialRoute) return initialRoute;
    if (typeof window === 'undefined') return { kind: 'home' };
    return parseBrowserRoute(window.location.pathname, window.location.hash);
  });
  const [techFilter, setTechFilter] = useState<string | null>(null);
  const [selectedCapability, setSelectedCapability] = useState<string | null>(null);

  useEffect(() => {
    // Upgrade legacy hash URLs (#/works, #/work/<id>) cleanly to canonical path URLs
    if (window.location.hash.startsWith('#/')) {
      const target = parseBrowserRoute(window.location.pathname, window.location.hash);
      window.history.replaceState(null, '', routeToPath(target));
    }

    const cleanupLenis = initLenis();
    const onRouteSync = () => {
      const nextRoute = parseBrowserRoute(window.location.pathname, window.location.hash);
      setRoute(nextRoute);
      if (window.location.hash.startsWith('#/') || nextRoute.kind !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onRouteSync);
    window.addEventListener('hashchange', onRouteSync);
    return () => {
      window.removeEventListener('popstate', onRouteSync);
      window.removeEventListener('hashchange', onRouteSync);
      cleanupLenis();
    };
  }, []);

  useEffect(() => {
    const seo = getRouteSeo(route);
    document.title = seo.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta('meta[name="description"]', 'name', 'description', seo.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
    setMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonicalUrl;

    const ldScript = document.getElementById('seo-json-ld');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(seo.jsonLd);
    }
  }, [route]);

  const navigateHome = (sectionId?: string) => {
    if (route.kind !== 'home') {
      const nextHash = sectionId ? `#${sectionId}` : '';
      window.history.pushState(null, '', `/${nextHash}`);
      setRoute({ kind: 'home' });
      if (sectionId) {
        setTimeout(() => {
          smoothScrollTo(`#${sectionId}`, 1.35);
        }, 90);
      } else {
        smoothScrollTo(0, 1.35);
      }
      return;
    }

    if (sectionId) {
      smoothScrollTo(`#${sectionId}`, 1.35);
    } else {
      smoothScrollTo(0, 1.35);
    }
  };

  const openArchive = () => {
    window.history.pushState(null, '', routeToPath({ kind: 'archive' }));
    setRoute({ kind: 'archive' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openProject = (id: string) => {
    window.history.pushState(null, '', routeToPath({ kind: 'project', id }));
    setRoute({ kind: 'project', id });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleFilterTech = (tech: string | null) => {
    setTechFilter(tech);
    if (tech) {
      setTimeout(() => {
        smoothScrollTo('#works', 1.25);
      }, 60);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <CustomCursor />
      <Header
        isHome={route.kind === 'home'}
        onNavigateHome={navigateHome}
        onOpenArchive={openArchive}
        onSelectCapability={setSelectedCapability}
      />

      {route.kind === 'home' && (
        <main className="flex-1">
          <HeroSection onNavigateSection={navigateHome} onOpenArchive={openArchive} />
          <IntroSection
            activeFilter={techFilter}
            onFilterTech={handleFilterTech}
            onNavigateAbout={() => navigateHome('about')}
          />
          <ProjectsSection
            activeFilter={techFilter}
            onClearFilter={() => setTechFilter(null)}
            onOpenProject={openProject}
            onOpenArchive={openArchive}
          />
          <CapabilitiesSection
            selectedId={selectedCapability}
            onSelectCapability={setSelectedCapability}
            onJumpToResume={() => navigateHome('resume')}
          />
          <ProcessSection />
          <AboutSection />
          <ResumeSection />
          <FaqSection />
        </main>
      )}

      {route.kind === 'archive' && (
        <ProjectsArchiveView
          onBackHome={() => navigateHome()}
          onSelectProject={openProject}
        />
      )}

      {route.kind === 'project' && (
        <ProjectDetailView
          projectId={route.id}
          onBackHome={() => navigateHome()}
          onOpenArchive={openArchive}
          onSelectProject={openProject}
        />
      )}

      <ClosingAndFooter
        onNavigateSection={navigateHome}
        onOpenArchive={openArchive}
        onOpenProject={openProject}
      />
    </div>
  );
}

export default App;
