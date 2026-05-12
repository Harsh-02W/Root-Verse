import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    excerpt: { type: String, required: true },
    body: { type: String, required: true },
    author: { type: String, default: 'RootVerse Editorial' },
    coverImage: String
  },
  { timestamps: true }
);

export const Blog = mongoose.models.Blog || mongoose.model('Blog', blogSchema);
