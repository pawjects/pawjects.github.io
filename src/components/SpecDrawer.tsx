import React, { useEffect, useState } from 'react';
import { ProjectEntry } from '../types';

interface SpecDrawerProps {
  project: ProjectEntry | null;
  onClose: () => void;
  triggerHaptic: (intensity?: 'light' | 'medium') => void;
}

export const SpecDrawer: React.FC<SpecDrawerProps> = ({
  project,
  onClose,
  triggerHaptic,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleCopy = async () => {
    triggerHaptic('medium');
    try {
      await navigator.clipboard.writeText(project.appUrl);
    } catch {
      const input = document.createElement('input');
      input.value = project.appUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <aside
        className="spec-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-top">
          <div>
            <div className="drawer-kicker">
              {project.platforms.join(' · ')}
            </div>
            <h2 id="drawer-project-title" className="drawer-title">
              {project.name}
            </h2>
          </div>

          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => {
              triggerHaptic('light');
              onClose();
            }}
            aria-label="Close project details"
          >
            ✕
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-meta-strip">
            <div className="drawer-meta-cell">
              <span className="drawer-meta-label">Status</span>
              <span className="drawer-meta-value">{project.releaseStatus}</span>
            </div>
            <div className="drawer-meta-cell">
              <span className="drawer-meta-label">Target</span>
              <span className="drawer-meta-value mono">{project.versionTag}</span>
            </div>
            <div className="drawer-meta-cell">
              <span className="drawer-meta-label">Repository</span>
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="drawer-meta-link mono"
                onClick={() => triggerHaptic('light')}
              >
                {project.repoSlug} ↗
              </a>
            </div>
          </div>

          <p className="drawer-description">{project.summary}</p>

          <div className="drawer-section">
            <h3 className="drawer-section-title">Technical Stack</h3>
            <div className="drawer-stack-list">
              {project.stack.map((tag) => (
                <span key={tag} className="drawer-stack-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="drawer-section">
            <h3 className="drawer-section-title">Architecture Notes</h3>
            <dl className="drawer-arch-list">
              {project.architecture.map((item) => (
                <div key={item.label} className="drawer-arch-item">
                  <dt className="drawer-arch-label">{item.label}</dt>
                  <dd className="drawer-arch-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="drawer-section">
            <h3 className="drawer-section-title">Live URL</h3>
            <div className="drawer-url-row">
              <span className="drawer-url-text">{project.appUrl}</span>
              <button
                type="button"
                className={`drawer-copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopy}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>

        <div className="drawer-footer">
          <a
            href={project.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-cta-primary"
            onClick={() => triggerHaptic('light')}
          >
            <span>{project.appHost}</span>
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-cta-secondary"
            onClick={() => triggerHaptic('light')}
          >
            GitHub (@pawjects)
          </a>
        </div>
      </aside>
    </div>
  );
};
