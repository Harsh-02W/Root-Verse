import { blogs, tools } from '../../../content/demo-data.js';

export function search(req, res) {
  const query = String(req.query.q || '').toLowerCase();

  const toolResults = tools.filter((tool) =>
    [tool.name, tool.summary, tool.category, ...(tool.tags || [])].join(' ').toLowerCase().includes(query)
  );

  const blogResults = blogs.filter((blog) =>
    [blog.title, blog.excerpt, blog.category].join(' ').toLowerCase().includes(query)
  );

  return res.json({ tools: toolResults, blogs: blogResults });
}
