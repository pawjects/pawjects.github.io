import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../data';
import { FilterCategory, ProjectEntry } from '../types';
import { QuickLaunchWidget } from './QuickLaunchWidget';
import { SpecDrawer } from './SpecDrawer';

interface PawjectsPortalProps {
  triggerHaptic: (intensity?: 'light' | 'medium') => void;
}

const FILTER_OPTIONS: FilterCategory[] = ['All', 'Android', 'Web'];

export const PawjectsPortal: React.FC<PawjectsPortalProps> = ({
  triggerHaptic,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [inspectedProject, setInspectedProject] = useState<ProjectEntry | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  const getCardLayoutClass = (project: ProjectEntry): string => {
    if (activeFilter === 'Android') {
      return 'bento-card bento-featured bento-android-half';
    }
    if (activeFilter === 'Web') {
      if (project.id === 'pawtify') {
        return 'bento-card bento-featured bento-web-full';
      }
      return 'bento-card bento-web-half';
    }
    // Asymmetric 2-column Bento layout for All:
    // PawGram & Pawtify span wider/featured proportions with PawTube & PawIDE alongside them
    switch (project.id) {
      case 'pawgram':
        return 'bento-card bento-featured bento-slot-pawgram';
      case 'pawtify':
        return 'bento-card bento-featured bento-slot-pawtify';
      case 'pawtube':
        return 'bento-card bento-slot-pawtube';
      case 'pawide':
        return 'bento-card bento-slot-pawide';
    }
  };

  return (
    <div className="studio-shell">
      <div className="studio-container">
        {/* Compact Top Bar */}
        <header className="top-nav-bar">
          <div className="brand-cluster">
            <a
              href="#top"
              className="brand-home"
              onClick={(e) => {
                e.preventDefault();
                triggerHaptic('light');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <img
                src="/paw.png"
                alt="pawjects logo"
                width={28}
                height={28}
                className="brand-logo-img"
              />
              <span className="brand-wordmark">pawjects</span>
            </a>
            <span className="brand-sub-badge">sky&apos;s pawjects</span>
          </div>

          <nav className="nav-links" aria-label="Workspace links">
            <a
              href="https://github.com/pawjects"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-text-link"
              onClick={() => triggerHaptic('light')}
            >
              GitHub <span className="nav-handle">(@pawjects)</span>
            </a>
            <a
              href="https://t.me/pawjects/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-text-link"
              onClick={() => triggerHaptic('light')}
            >
              Telegram
            </a>
          </nav>
        </header>

        <main id="top">
          {/* Asymmetric Split Hero */}
          <section className="hero-split" aria-labelledby="studio-headline">
            <div className="hero-copy-col">
              <h1 id="studio-headline" className="hero-headline">
                Apps &amp; tools built for everyday speed.
              </h1>
              <p className="hero-lead">
                Open-source Android clients, media players, and web utilities built
                under sky&apos;s pawjects.
              </p>

              <div className="hero-org-row">
                <a
                  href="https://github.com/pawjects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-org-link"
                  onClick={() => triggerHaptic('light')}
                >
                  <span>github.com/pawjects</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <span className="hero-org-sep" aria-hidden="true">
                  ·
                </span>
                <a
                  href="https://t.me/pawjects/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-org-link"
                  onClick={() => triggerHaptic('light')}
                >
                  <span>t.me/pawjects</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="hero-widget-col">
              <QuickLaunchWidget
                projects={PROJECTS}
                onInspect={(project) => setInspectedProject(project)}
                triggerHaptic={triggerHaptic}
              />
            </div>
          </section>

          {/* Filterable Asymmetric Bento Grid (Clean Typographic Cards) */}
          <section className="bento-section" aria-labelledby="projects-heading">
            <div className="bento-toolbar">
              <h2 id="projects-heading" className="bento-heading">
                Projects
              </h2>

              <div
                className="filter-tabs"
                role="tablist"
                aria-label="Filter projects by platform"
              >
                {FILTER_OPTIONS.map((category) => {
                  const isActive = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`filter-tab ${isActive ? 'is-active' : ''}`}
                      onClick={() => {
                        triggerHaptic('light');
                        setActiveFilter(category);
                      }}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`bento-grid filter-mode-${activeFilter.toLowerCase()}`}
              key={activeFilter}
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className={getCardLayoutClass(project)}
                >
                  <div className="card-top">
                    <div className="card-title-row">
                      <h3 className="bento-card-title">{project.name}</h3>
                      <span className="card-version-tag">{project.versionTag}</span>
                    </div>

                    <div className="card-platforms" aria-label="Platforms">
                      {project.platforms.map((platform, idx) => (
                        <React.Fragment key={platform}>
                          {idx > 0 && (
                            <span className="platform-sep" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <span className="platform-badge">{platform}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <p className="bento-card-summary">{project.summary}</p>

                  <div className="card-spec-strip">
                    <div className="card-highlights">
                      {project.highlights.map((item, idx) => (
                        <React.Fragment key={item}>
                          {idx > 0 && (
                            <span className="highlight-sep" aria-hidden="true">
                              /
                            </span>
                          )}
                          <span className="highlight-item">{item}</span>
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="card-stack-preview">
                      {project.stack.slice(0, project.featured ? 3 : 2).map((tech) => (
                        <span key={tech} className="card-tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bento-card-actions">
                    <a
                      href={project.appUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-btn-launch"
                      onClick={() => triggerHaptic('light')}
                    >
                      <span>{project.appHost}</span>
                      <span className="launch-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>

                    <div className="card-secondary-actions">
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-btn-ghost"
                        onClick={() => triggerHaptic('light')}
                      >
                        Source
                      </a>

                      <button
                        type="button"
                        className="card-btn-ghost"
                        onClick={() => {
                          triggerHaptic('light');
                          setInspectedProject(project);
                        }}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>

        {/* Minimal Studio Footer */}
        <footer className="studio-footer">
          <div className="footer-left">
            <img
              src="/paw.png"
              alt="pawjects logo"
              width={20}
              height={20}
              className="footer-logo-img"
            />
            <span className="footer-brand">sky&apos;s pawjects</span>
            <span className="footer-sep" aria-hidden="true">
              ·
            </span>
            <a
              href="https://github.com/pawjects"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-mono-link"
              onClick={() => triggerHaptic('light')}
            >
              github.com/pawjects
            </a>
          </div>

          <div className="footer-right">
            <a
              href="https://t.me/pawjects/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              onClick={() => triggerHaptic('light')}
            >
              Telegram
            </a>
            <span className="footer-sep" aria-hidden="true">
              ·
            </span>
            <span className="footer-domain">pawjects.meow</span>
          </div>
        </footer>
      </div>

      {/* Interactive Details Slide-Over Drawer */}
      <SpecDrawer
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
        triggerHaptic={triggerHaptic}
      />
    </div>
  );
};
