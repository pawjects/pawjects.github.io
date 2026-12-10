import React, { useState } from 'react';
import { ProjectEntry, ProjectId } from '../types';

interface QuickLaunchWidgetProps {
  projects: ProjectEntry[];
  onInspect: (project: ProjectEntry) => void;
  triggerHaptic: (intensity?: 'light' | 'medium') => void;
}

export const QuickLaunchWidget: React.FC<QuickLaunchWidgetProps> = ({
  projects,
  onInspect,
  triggerHaptic,
}) => {
  const [selectedId, setSelectedId] = useState<ProjectId>(projects[0].id);
  const [copiedId, setCopiedId] = useState<ProjectId | null>(null);

  const activeProject =
    projects.find((item) => item.id === selectedId) ?? projects[0];

  const handleSelect = (id: ProjectId) => {
    triggerHaptic('light');
    setSelectedId(id);
  };

  const handleCopyUrl = async () => {
    triggerHaptic('medium');
    try {
      await navigator.clipboard.writeText(activeProject.appUrl);
    } catch {
      const input = document.createElement('input');
      input.value = activeProject.appUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedId(activeProject.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === activeProject.id ? null : current));
    }, 1800);
  };

  const handleListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = projects.findIndex((p) => p.id === activeProject.id);
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = projects[(currentIndex + 1) % projects.length];
      handleSelect(next.id);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = projects[(currentIndex - 1 + projects.length) % projects.length];
      handleSelect(prev.id);
    }
  };

  const isCopied = copiedId === activeProject.id;

  return (
    <aside className="quick-launch" aria-label="Quick Launch command switcher">
      <div className="ql-header">
        <span className="ql-title">Quick Launch</span>
        <span className="ql-org">@pawjects</span>
      </div>

      <div
        className="ql-list"
        role="listbox"
        aria-label="Select a Pawjects release"
        onKeyDown={handleListKeyDown}
      >
        {projects.map((project) => {
          const isActive = project.id === activeProject.id;
          return (
            <button
              key={project.id}
              type="button"
              role="option"
              aria-selected={isActive}
              className={`ql-item ${isActive ? 'is-active' : ''}`}
              onClick={() => handleSelect(project.id)}
            >
              <span className="ql-item-left">
                <span className="ql-item-name">{project.name}</span>
                <span className="ql-item-platforms">
                  {project.platforms.join(' · ')}
                </span>
              </span>
              <span className="ql-item-host">{project.appHost}</span>
            </button>
          );
        })}
      </div>

      <div className="ql-preview-bar">
        <div className="ql-url-box" title={activeProject.appUrl}>
          <span className="ql-url-scheme">https://</span>
          <span className="ql-url-host">{activeProject.appHost}</span>
        </div>

        <div className="ql-actions">
          <button
            type="button"
            className={`ql-btn-secondary ${isCopied ? 'is-copied' : ''}`}
            onClick={handleCopyUrl}
          >
            {isCopied ? 'Copied' : 'Copy'}
          </button>

          <button
            type="button"
            className="ql-btn-secondary"
            onClick={() => {
              triggerHaptic('light');
              onInspect(activeProject);
            }}
          >
            Details
          </button>

          <a
            href={activeProject.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ql-btn-primary"
            onClick={() => triggerHaptic('light')}
          >
            <span>Launch</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </aside>
  );
};
