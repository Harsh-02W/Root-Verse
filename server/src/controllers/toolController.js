import { categories, tools } from '../../../content/demo-data.js';
import { fetchGitHubStats } from '../services/githubService.js';

export function listTools(req, res) {
  const { q = '', category, featured } = req.query;
  const query = q.toLowerCase();

  const filtered = tools.filter((tool) => {
    const matchesQuery = !query || [tool.name, tool.summary, tool.category, ...(tool.tags || [])].join(' ').toLowerCase().includes(query);
    const matchesCategory = !category || tool.category === category;
    const matchesFeatured = featured === undefined || featured === '' ? true : String(tool.featured) === featured;
    return matchesQuery && matchesCategory && matchesFeatured;
  });

  return res.json({ categories, tools: filtered });
}

export async function getTool(req, res) {
  const tool = tools.find((item) => item.id === req.params.id || item.slug === req.params.id);
  if (!tool) {
    return res.status(404).json({ message: 'Tool not found' });
  }

  let github = null;
  try {
    github = await fetchGitHubStats(tool.githubUrl.replace('https://github.com/', ''));
  } catch {
    github = null;
  }

  return res.json({ ...tool, github });
}

export function createTool(req, res) {
  return res.status(201).json({ message: 'Tool created', tool: req.body });
}

export function updateTool(req, res) {
  return res.json({ message: 'Tool updated', tool: { id: req.params.id, ...req.body } });
}

export function deleteTool(req, res) {
  return res.json({ message: 'Tool deleted', id: req.params.id });
}
