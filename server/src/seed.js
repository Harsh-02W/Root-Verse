import dotenv from 'dotenv';
dotenv.config();

import { categories, tools, blogs } from '../../content/demo-data.js';
import { connectDB } from './config/db.js';
import { Tool } from './models/Tool.js';
import { Blog } from './models/Blog.js';

async function seed() {
  await connectDB().catch(() => null);

  const normalizedTools = tools.map((tool) => ({
    ...tool,
    slug: tool.id
  }));

  const normalizedBlogs = blogs.map((blog) => ({
    ...blog,
    slug: blog.id
  }));

  await Tool.deleteMany({}).catch(() => null);
  await Blog.deleteMany({}).catch(() => null);

  await Tool.insertMany(normalizedTools).catch(() => null);
  await Blog.insertMany(normalizedBlogs).catch(() => null);

  console.log(`Seeded RootVerse with ${categories.length} categories, ${tools.length} tools, and ${blogs.length} blogs.`);
}

seed();
