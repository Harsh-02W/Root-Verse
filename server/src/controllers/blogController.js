import { blogs } from '../../../content/demo-data.js';
import { marked } from 'marked';

export function listBlogs(req, res) {
  return res.json({ blogs });
}

export function getBlog(req, res) {
  const blog = blogs.find((item) => item.id === req.params.id || item.slug === req.params.id);
  if (!blog) {
    return res.status(404).json({ message: 'Blog not found' });
  }

  return res.json({ ...blog, html: marked.parse(blog.body) });
}

export function createBlog(req, res) {
  return res.status(201).json({ message: 'Blog created', blog: req.body });
}

export function updateBlog(req, res) {
  return res.json({ message: 'Blog updated', blog: { id: req.params.id, ...req.body } });
}

export function deleteBlog(req, res) {
  return res.json({ message: 'Blog deleted', id: req.params.id });
}
