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
import { initLenis, smoothScrollTo } from './utils/lenisScroll';

type RouteView =
  | { type: 'home' }
  | { type: 'archive' }
  | { type: 'project'; id: string };

function parseHashRoute(): RouteView {
  const hash = window.location.hash;
  if (hash === '#/works') return { type: 'archive' };
  if (hash.startsWith('#/work/')) {
    const id = hash.replace('#/work/', '').trim();
    if (id) return { type: 'project', id };
  }
  return { type: 'home' };
}

export function App() {
  const [route, setRoute] = useState<RouteView>(() => parseHashRoute());
  const [techFilter, setTechFilter] = useState<string | null>(null);
  const [selectedCapability, setSelectedCapability] = useState<string | null>(null);

  useEffect(() => {
    const cleanupLenis = initLenis();
    const onHashChange = () => {
      setRoute(parseHashRoute());
      if (window.location.hash.startsWith('#/')) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      cleanupLenis();
    };
  }, []);

  const navigateHome = (sectionId?: string) => {
    if (route.type !== 'home') {
      window.location.hash = '#/';
      setRoute({ type: 'home' });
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
    window.location.hash = '#/works';
    setRoute({ type: 'archive' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openProject = (id: string) => {
    window.location.hash = `#/work/${id}`;
    setRoute({ type: 'project', id });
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
        isHome={route.type === 'home'}
        onNavigateHome={navigateHome}
        onOpenArchive={openArchive}
        onSelectCapability={setSelectedCapability}
      />

      {route.type === 'home' && (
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

      {route.type === 'archive' && (
        <ProjectsArchiveView
          onBackHome={() => navigateHome()}
          onSelectProject={openProject}
        />
      )}

      {route.type === 'project' && (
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
