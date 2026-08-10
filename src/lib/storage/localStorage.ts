import { AbntProject } from '@/types/abnt';
import { INITIAL_EMPTY_PROJECT, SAMPLE_PROJECT } from '@/lib/abnt/abntConfig';

const PROJECTS_LIST_KEY = 'abnt_facil_projects_list';
const ACTIVE_PROJECT_KEY = 'abnt_facil_active_project';

export function getSavedProjects(): AbntProject[] {
  try {
    const raw = localStorage.getItem(PROJECTS_LIST_KEY);
    if (!raw) return [SAMPLE_PROJECT];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse saved projects', e);
    return [SAMPLE_PROJECT];
  }
}

export function saveProjectsList(projects: AbntProject[]): void {
  try {
    localStorage.setItem(PROJECTS_LIST_KEY, JSON.stringify(projects));
  } catch (e) {
    console.error('Failed to save projects list', e);
  }
}

export function getActiveProject(): AbntProject {
  try {
    const raw = localStorage.getItem(ACTIVE_PROJECT_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to load active project', e);
  }
  return SAMPLE_PROJECT;
}

export function saveActiveProject(project: AbntProject): void {
  try {
    const updated = {
      ...project,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(ACTIVE_PROJECT_KEY, JSON.stringify(updated));

    // Also sync in the projects list
    const list = getSavedProjects();
    const idx = list.findIndex((p) => p.id === updated.id);
    if (idx >= 0) {
      list[idx] = updated;
    } else {
      list.unshift(updated);
    }
    saveProjectsList(list);
  } catch (e) {
    console.error('Failed to save active project', e);
  }
}

export function createNewProject(title?: string): AbntProject {
  const newProj: AbntProject = {
    ...INITIAL_EMPTY_PROJECT,
    id: 'proj-' + Date.now(),
    title: title || 'Novo Trabalho Acadêmico',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveActiveProject(newProj);
  return newProj;
}

export function deleteProject(id: string): AbntProject[] {
  const list = getSavedProjects().filter((p) => p.id !== id);
  saveProjectsList(list);
  return list;
}

export function exportProjectToJson(project: AbntProject): void {
  const jsonString = JSON.stringify(project, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ABNT_Facil_${project.title.replace(/[^a-zA-Z0-9]/g, '_')}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function importProjectFromJson(jsonContent: string): AbntProject | null {
  try {
    const parsed = JSON.parse(jsonContent) as AbntProject;
    if (parsed && parsed.id && parsed.title && parsed.sections) {
      // Ensure unique ID on import to avoid collisions
      parsed.id = 'imported-' + Date.now();
      parsed.updatedAt = new Date().toISOString();
      saveActiveProject(parsed);
      return parsed;
    }
  } catch (e) {
    console.error('Invalid JSON file', e);
  }
  return null;
}