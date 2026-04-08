'use server';

import fs from 'fs/promises';
import path from 'path';
import { Project, Illustration } from '@/data/projects';

const DATA_PATH = path.join(process.cwd(), 'data', 'projects.json');

export async function getProjectsData() {
  const fileContent = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(fileContent);
}

export async function saveProjectsData(data: { projects: Project[], illustrations: Illustration[] }) {
  // In a real production app, you'd add authentication here.
  // For this local CMS, we'll assume the environment is secure or simple.
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), 'utf-8');
  return { success: true };
}
