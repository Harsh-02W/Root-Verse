import mongoose from 'mongoose';

const toolSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    summary: { type: String, required: true },
    description: { type: String, default: '' },
    logo: { type: String, default: '' },
    stars: { type: String, default: '0' },
    forks: { type: String, default: '0' },
    tags: [{ type: String }],
    officialUrl: String,
    githubUrl: String,
    install: String,
    architecture: String,
    screenshots: [{ type: String }],
    alternatives: [{ type: String }],
    featured: { type: Boolean, default: false },
    trending: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Tool = mongoose.models.Tool || mongoose.model('Tool', toolSchema);
