export type ProjectId = 'pawgram' | 'pawtify' | 'pawtube' | 'pawide';

export interface ArchitectureDetail {
  label: string;
  value: string;
}

export interface ProjectEntry {
  id: ProjectId;
  name: string;
  platforms: string[];
  featured: boolean;
  releaseStatus: string;
  versionTag: string;
  summary: string;
  highlights: string[];
  appUrl: string;
  appHost: string;
  sourceUrl: string;
  repoSlug: string;
  stack: string[];
  architecture: ArchitectureDetail[];
}
