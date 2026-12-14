// server/projectsManager.js - Persistent Project Storage for Veyqora Platform
// Manages saving, loading, updating, and deleting user Flutter/Android app projects

import path from 'path';
import fs from 'fs-extra';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');

// Ensure directory and initial file exist
fs.ensureDirSync(DATA_DIR);
if (!fs.existsSync(PROJECTS_FILE)) {
  fs.writeJsonSync(PROJECTS_FILE, [], { spaces: 2 });
}

export async function getAllProjects(userId = null) {
  try {
    const projects = await fs.readJson(PROJECTS_FILE);
    if (!userId || userId === 'all') return projects;
    return projects.filter(p => !p.userId || p.userId === userId);
  } catch (err) {
    return [];
  }
}

export async function getProjectById(id) {
  const projects = await getAllProjects();
  return projects.find(p => p.id === id) || null;
}

export async function saveProject(projectData, userId = null) {
  const projects = await getAllProjects();
  const id = projectData.id || `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  
  const existingIdx = projects.findIndex(p => p.id === id);
  const now = new Date().toISOString();

  const record = {
    ...projectData,
    id,
    userId: userId || projectData.userId || 'usr_default',
    updatedAt: now,
    createdAt: existingIdx >= 0 ? projects[existingIdx].createdAt : now,
  };

  if (existingIdx >= 0) {
    projects[existingIdx] = record;
  } else {
    projects.unshift(record); // newest first
  }

  await fs.writeJson(PROJECTS_FILE, projects, { spaces: 2 });
  return record;
}

export async function deleteProject(id) {
  const projects = await getAllProjects();
  const filtered = projects.filter(p => p.id !== id);
  await fs.writeJson(PROJECTS_FILE, filtered, { spaces: 2 });
  return { success: true, id };
}
